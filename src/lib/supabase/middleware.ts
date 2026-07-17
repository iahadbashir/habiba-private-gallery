import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { getConfiguredAdminEmail, getSupabasePublicConfig } from "@/lib/env";

function isProtectedAdminPath(pathname: string): boolean {
  return pathname === "/admin" || pathname.startsWith("/admin/");
}

function isAdminLoginPath(pathname: string): boolean {
  return pathname === "/admin/login";
}

function loginRedirect(request: NextRequest): NextResponse {
  const url = request.nextUrl.clone();
  const redirectTo = new URL("/admin/login", url.origin);

  if (isProtectedAdminPath(url.pathname) && !isAdminLoginPath(url.pathname)) {
    redirectTo.searchParams.set("next", `${url.pathname}${url.search}`);
  }

  return NextResponse.redirect(redirectTo);
}

export async function updateSession(request: NextRequest): Promise<NextResponse> {
  const config = getSupabasePublicConfig();
  const { pathname } = request.nextUrl;

  if (!config) {
    if (isProtectedAdminPath(pathname) && !isAdminLoginPath(pathname)) {
      return loginRedirect(request);
    }

    return NextResponse.next({ request });
  }

  let response = NextResponse.next({ request });

  const supabase = createServerClient(config.url, config.anonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet, headers) {
        cookiesToSet.forEach(({ name, value }) => {
          request.cookies.set(name, value);
        });

        response = NextResponse.next({ request });

        cookiesToSet.forEach(({ name, value, options }) => {
          response.cookies.set(name, value, options);
        });

        Object.entries(headers).forEach(([key, value]) => {
          response.headers.set(key, value);
        });
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const adminEmail = getConfiguredAdminEmail();
  const isAuthorized =
    user && (!adminEmail || user.email?.trim().toLowerCase() === adminEmail);

  if (isProtectedAdminPath(pathname) && !isAdminLoginPath(pathname)) {
    if (!user) {
      return loginRedirect(request);
    }

    if (!isAuthorized) {
      await supabase.auth.signOut();
      return NextResponse.redirect(new URL("/admin/login", request.url));
    }
  }

  if (isAdminLoginPath(pathname) && isAuthorized) {
    return NextResponse.redirect(new URL("/admin", request.url));
  }

  return response;
}
