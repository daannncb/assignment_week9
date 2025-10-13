User Stories
🐿️ As a user, I want to sign up and log in securely using Clerk so that I can interact with the app as a user on the site and edit my user profile.
🐿️ As a user, I want to see an error/not found page (using error.js or not-found.js) if I try to visit a page on the site which doesn’t exist.
🐿️ As a user, I want an enhanced user experience with modern UI components, such as using a Radix UI Primitive or a similar library, so that the interface is more intuitive and visually appealing.
🐿️ As a user, I want to create and manage my profile, including adding information like a biography, so that I can personalise my account.
🐿️ As a user, I want to create my posts to be displayed on my profile page so that I can share and manage my content easily.
Requirements
🎯 Set up user sign-up and user login using Clerk. TICK
🎯 Create and display an error/not found page if the user visits a page that doesn’t exist. TICK -> link to more pages
🎯 Use 1 or more Radix UI Primitive component, or something similar (e.g. use of a different component library to enhance UX, not just Tailwind).
🎯 Enable users to create a user profile, and input profile information (such as a user biography) using a form. Users and user information should be stored in their own table in the database and handled with an appropriate route.
🎯 Enable users to create posts associated with their Clerk userId. Posts should be displayed on the user’s profile page.

## Reflections

This was a disappointing endpoint for this project. Where I left things on Friday was pretty good, but there was such a lack of time over the weekend for me to get anything changed, and when I sat down to sort it out, realised there were far more issues than I thought.

I was convinced things were working fine, and they were, until I signed out of a test account and tried to use the site unauthenticated. Turns out there were quite a few problems then.

Deploying to vercel took some doing, as everywhere I'd called currentUser() was returning null for the signed out status, and vercel was desperately trying to render these erroring pages in a way I had not anticipated.

I think one of the bigger problems I had here was not robustly testing as I went, and built problems on top of problems, which took a whole lot of finding once I realised there was an issue.

I've hit a good few requirements, but with a free weekend (best buds joint 30th) I could have actually made something of this. Major issues abound, but particularly user's names not displaying on posts, generally shoddy styles, no redirecting, an abandonment of theme switching, and error pages removed due to suspicion they were causing deployment issues. Page not found works, though.

## References

https://developer.mozilla.org/en-US/docs/Web/HTML/How_to/Use_data_attributes#javascript_access
There are some shenanigans going on here with "data-" in html attributes and css access with these. I scanned through and sorta just splattered them around a bit.
This was for my plans to use a switch to change for light to dark, but I ran into issues with wrapping my layout in a client component and the changes that would involve - button, sadly, does nothing

https://www.radix-ui.com/primitives/docs/components/switch
