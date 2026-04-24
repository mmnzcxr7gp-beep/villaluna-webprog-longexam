import { Outlet } from 'react-router-dom';
import nuLogo from '../assets/img/NU LOGO.svg';

const AuthLayout = () => {
  return (
    <section className="min-h-screen bg-nu-bg text-nu-text">
      <div className="grid min-h-screen w-full lg:grid-cols-[1fr_0.95fr]">
        <div className="flex items-center justify-center border-b-2 border-nu-border bg-nu-blue p-8 sm:p-10 lg:border-b-0 lg:border-r-2 lg:border-nu-border lg:p-16">
          <div className="flex w-full max-w-md items-center justify-center rounded-4xl border-2 border-dashed border-white/30 bg-white/10 p-8 sm:p-10">
            <img
              src={nuLogo}
              alt="National University Logo"
              className="h-auto w-full max-w-[16rem] object-contain"
            />
          </div>
        </div>

        <main className="flex items-center bg-nu-surface px-6 py-10 sm:px-10 lg:px-16">
          <div className="mx-auto w-full max-w-md">
            <Outlet />
          </div>
        </main>
      </div>
    </section>
  );
};

export default AuthLayout;

