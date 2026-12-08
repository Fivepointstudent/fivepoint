import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { isSupabaseConfigured, supabasePublishableKey, supabaseUrl } from "@/lib/env";

/** Route prefixes that require a signed-in student. */
const PROTECTED_PREFIXES = ["/dashboard", "/projects", "/assistant", "/settings", "/onboarding"];
/** Auth pages a signed-in student should skip. */
const AUTH_PAGES = ["/login", "/signup"];

/**
 * Refreshes the Supabase session cookie and does optimistic redirects.
 * Real authorization happens in the database (Row Level Security) and in
 * each server action / route handler — this is only a fast first check.
 */
export async function updateSession(request: NextRequest) {
  // Before Supabase keys are configured (Stage 1), let every page render for preview.
  if (!isSupabaseConfigured) return NextResponse.next({ request });

  let response = NextResponse.next({ request });

  const supabase = createServerClient(supabaseUrl, supabasePublishableKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet, headers) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, options),
        );
        Object.entries(headers).forEach(([key, value]) => response.headers.set(key, value));
      },
    },
  });

  // Must run before anything else so a refreshed token is written to the response.
  const { data } = await supabase.auth.getClaims();
  const isSignedIn = Boolean(data?.claims);
  const path = request.nextUrl.pathname;

  const redirectTo = (pathname: string) => {
    const url = request.nextUrl.clone();
    url.pathname = pathname;
    url.search = "";
    if (pathname === "/login") url.searchParams.set("next", path);
    const redirect = NextResponse.redirect(url);
    response.cookies.getAll().forEach((c) => redirect.cookies.set(c));
    return redirect;
  };

  if (!isSignedIn && PROTECTED_PREFIXES.some((p) => path.startsWith(p))) {
    return redirectTo("/login");
  }
  if (isSignedIn && AUTH_PAGES.includes(path)) {
    return redirectTo("/dashboard");
  }

  return response;
}
