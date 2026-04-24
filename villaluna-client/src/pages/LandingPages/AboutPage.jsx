import Button from '../../components/Button';
import logo from '../../assets/img/nubdexchange_logo.png';
import shirt2 from '../../assets/img/shirt2.jpeg';
import shirt3 from '../../assets/img/shirt 3.jpeg';
import shirt4 from '../../assets/img/shirt4.jpeg';
import shirts from '../../assets/img/shirts.jpeg';

const AboutPage = () => {
  return (
    <div className="flex w-full flex-col gap-6">
      <section className="border-y-2 border-nu-border bg-nu-surface px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div className="rounded-3xl border-2 border-dashed border-nu-border bg-nu-bg p-6">
            <div className="flex min-h-72 items-center justify-center rounded-[1.25rem] bg-nu-bg">
              <img src={logo} alt="BulldogEx" className="h-32 w-32 rounded-full border-2 border-nu-blue bg-nu-surface object-contain" />
            </div>
          </div>

          <div>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-nu-text-secondary">
              About Store
            </p>
            <h1 className="max-w-xl text-3xl font-bold leading-tight text-nu-text sm:text-4xl">
              A campus shop focused on useful products and simple ordering.
            </h1>
            <p className="mt-4 max-w-lg text-sm leading-7 text-nu-text-secondary sm:text-base">
              BulldogEx Shop keeps the low-fidelity layout system while presenting clear
              product categories, quick actions, and straightforward store information.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button to="/" variant="primary">
                Back Home
              </Button>
              <Button to="/products">Open Products</Button>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y-2 border-nu-border bg-nu-surface px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="mb-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-nu-text-secondary">
            Store Overview
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-nu-text">Quick store blocks</h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-3xl border-2 border-nu-border bg-nu-bg p-5">
            <p className="text-2xl font-bold text-nu-blue">08</p>
            <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-nu-text-secondary">
              Items
            </p>
          </div>
          <div className="rounded-3xl border-2 border-nu-border bg-nu-bg p-5">
            <p className="text-2xl font-bold text-nu-blue">06</p>
            <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-nu-text-secondary">
              Categories
            </p>
          </div>
          <div className="rounded-3xl border-2 border-nu-border bg-nu-bg p-5">
            <p className="text-2xl font-bold text-nu-blue">03</p>
            <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-nu-text-secondary">
              Pickup Slots
            </p>
          </div>
          <div className="rounded-3xl border-2 border-nu-border bg-nu-bg p-5">
            <p className="text-2xl font-bold text-nu-blue">24</p>
            <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-nu-text-secondary">
              Orders
            </p>
          </div>
        </div>
      </section>

      <section className="border-y-2 border-nu-border bg-nu-surface px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-nu-text-secondary">
              Store Flow
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-nu-text">Stacked shopping wireframe</h2>

            <div className="mt-6 space-y-4">
              <article className="rounded-3xl border-2 border-nu-border bg-nu-bg p-5 shadow-sm transition hover:shadow-md hover:border-nu-blue/30">
                <h3 className="text-lg font-semibold text-nu-text">Curated Catalog</h3>
                <p className="mt-3 text-sm leading-6 text-nu-text-secondary">
                  Products are grouped by daily need so shoppers can scan faster.
                </p>
              </article>

              <article className="rounded-3xl border-2 border-nu-border bg-nu-bg p-5 shadow-sm transition hover:shadow-md hover:border-nu-blue/30">
                <h3 className="text-lg font-semibold text-nu-text">Simple Checkout</h3>
                <p className="mt-3 text-sm leading-6 text-nu-text-secondary">
                  Product pages keep price, stock, and action buttons easy to find.
                </p>
              </article>

              <article className="rounded-3xl border-2 border-nu-border bg-nu-bg p-5 shadow-sm transition hover:shadow-md hover:border-nu-blue/30">
                <h3 className="text-lg font-semibold text-nu-text">Pickup Ready</h3>
                <p className="mt-3 text-sm leading-6 text-nu-text-secondary">
                  Store information stays direct for students who need quick order updates.
                </p>
              </article>
            </div>
          </div>

          <div className="rounded-3xl border-2 border-nu-border bg-nu-bg p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-nu-text-secondary">
              Category Grid
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="aspect-square overflow-hidden rounded-[1.25rem] bg-nu-bg">
                <img src={shirt2} alt="Shirt 2" className="h-full w-full object-cover" />
              </div>
              <div className="aspect-square overflow-hidden rounded-[1.25rem] bg-nu-bg">
                <img src={shirt3} alt="Shirt 3" className="h-full w-full object-cover" />
              </div>
              <div className="aspect-square overflow-hidden rounded-[1.25rem] bg-nu-bg">
                <img src={shirt4} alt="Shirt 4" className="h-full w-full object-cover" />
              </div>
              <div className="aspect-square overflow-hidden rounded-[1.25rem] bg-nu-bg">
                <img src={shirts} alt="Shirts" className="h-full w-full object-cover" />
              </div>
            </div>
            <Button to="/products" className="mt-5">View Products</Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;

