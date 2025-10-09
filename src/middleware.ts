import {
  auth,
  clerkMiddleware,
  createRouteMatcher,
} from "@clerk/nextjs/server";

const isProtected = createRouteMatcher(["/posts(.*)", "/supersecretroute(.*)"]);
//protects /posts and anthing after

export default clerkMiddleware(async (auth, req) => {
  //logic to determine accessibility goes here;
  //if in protected route, check for authentication
  //if req in protected route, activate middleware
  if (isProtected(req)) await auth.protect();
});

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for API routes
    "/(api|trpc)(.*)",
  ],
};
