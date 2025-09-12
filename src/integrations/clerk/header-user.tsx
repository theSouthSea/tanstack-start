import {
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
} from '@clerk/clerk-react'

export default function HeaderUser() {
  return (
    <>
      <SignedIn>
        <UserButton />
      </SignedIn>
      <SignedOut>
        <SignInButton
          forceRedirectUrl="/demo/start/server-funcs"
          signUpForceRedirectUrl="/auth/sign-in"
          oauthFlow="redirect"
        >
          <button>Custom sign in button</button>
        </SignInButton>
        {/* <SignUpButton
          forceRedirectUrl="/auth/sign-in"
          signInForceRedirectUrl="/demo/start/server-funcs"
          oauthFlow="redirect"
        >
          <button>Custom sign up button</button>
        </SignUpButton> */}
        <SignUpButton />
        {/* <SignInButton
          forceRedirectUrl="/demo/start/server-funcs"
          signUpForceRedirectUrl="/auth/sign-up"
          oauthFlow="redirect"
        >
          <button>Custom sign in button</button>
        </SignInButton> */}
      </SignedOut>
    </>
  )
}
