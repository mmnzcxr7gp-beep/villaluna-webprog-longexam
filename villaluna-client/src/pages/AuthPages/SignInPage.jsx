import { Link } from 'react-router-dom';
import Button from '../../components/Button';

const inputClasses =
  'mt-2 w-full rounded-xl border border-nu-border bg-nu-bg px-4 py-3 text-sm text-nu-text outline-none transition placeholder:text-nu-text-secondary focus:border-nu-blue focus:bg-nu-surface focus:ring-1 focus:ring-nu-blue';

const actionButtonClassName = 'w-full rounded-xl py-3 text-[11px] tracking-[0.2em]';

const SignInPage = () => {
  return (
    <>
      <h1 className="text-3xl font-bold tracking-tight text-nu-text sm:text-4xl">Log In</h1>
      <p className="mt-3 text-sm leading-6 text-nu-text-secondary">
        Access your store account to review orders, saved items, and pickup details.
      </p>

      <form className="mt-8 space-y-5">
        <div>
          <label htmlFor="signin-email" className="text-sm font-medium text-nu-text">
            Email Address
          </label>
          <input
            id="signin-email"
            type="email"
            placeholder="student@email.com"
            autoComplete="email"
            className={inputClasses}
          />
        </div>

        <div>
          <label htmlFor="signin-password" className="text-sm font-medium text-nu-text">
            Password
          </label>
          <input
            id="signin-password"
            type="password"
            placeholder="Password"
            autoComplete="current-password"
            className={inputClasses}
          />
          <p className="mt-2 text-xs leading-5 text-nu-text-secondary">
            It must be a combination of minimum 8 letters, numbers, and symbols.
          </p>
        </div>

        <div className="flex items-center justify-between gap-4 text-sm">
          <label className="flex items-center gap-2 text-nu-text-secondary">
            <input type="checkbox" className="h-4 w-4 rounded border-nu-border accent-nu-blue" />
            <span>Remember me</span>
          </label>
          <button type="button" className="font-medium text-nu-blue transition hover:text-nu-gold">
            Forgot Password?
          </button>
        </div>

        <Button type="submit" variant="primary" className={actionButtonClassName}>
          Log In
        </Button>

        <div className="grid gap-3 pt-2 sm:grid-cols-2">
          <Button type="button" variant="secondary" className={actionButtonClassName}>
            Log In with Google
          </Button>
          <Button type="button" variant="secondary" className={actionButtonClassName}>
            Log In with Apple
          </Button>
        </div>
      </form>

      <div className="mt-8 border-t border-nu-border pt-6 text-sm text-nu-text-secondary">
        No account yet?{' '}
        <Link to="/signup" className="font-semibold text-nu-blue transition hover:text-nu-gold">
          Sign Up
        </Link>
      </div>
    </>
  );
};

export default SignInPage;

