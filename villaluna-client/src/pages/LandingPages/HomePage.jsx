import Button from '../../components/Button';
import banner from '../../assets/img/nu_bulldogex_banner.jpg';
import categ1 from '../../assets/img/CATEG1.jpeg';
import categ2 from '../../assets/img/CATEG2.jpeg';
import categ3 from '../../assets/img/CATEG3.jpeg';

const HomePage = () => {
    return (
        <div className="flex w-full flex-col gap-6">
            <section className="relative min-h-[28rem] overflow-hidden border-y-2 border-nu-blue bg-nu-blue px-4 py-10 sm:px-6 lg:px-8">
                <img
                    src={banner}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-nu-blue/55" />

                <div className="relative z-10 flex min-h-[22rem] items-start justify-end text-right sm:min-h-[24rem]">
                    <div className="max-w-xl">
                        <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-nu-gold">
                            Campus Marketplace
                        </p>
                        <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl">
                            Welcome to BulldogEx Shop
                        </h1>
                        <p className="mt-4 text-sm leading-7 text-white/90 sm:text-base">
                            Explore campus uniforms, student essentials, and school merch in one
                            quick storefront.
                        </p>
                        <div className="mt-6 flex flex-wrap justify-end gap-3">
                            <Button to="/products">
                                Shop Now
                            </Button>
                            <Button to="/about" variant="primary">
                                About Store
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            <section className="border-y-2 border-nu-border bg-nu-surface px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
                <div className="mb-6">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-nu-text-secondary">
                        Store Overview
                    </p>
                    <h2 className="mt-2 text-2xl font-semibold text-nu-text">Quick shopping blocks</h2>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="rounded-3xl border-2 border-nu-border bg-nu-bg p-5">
                        <p className="text-2xl font-bold text-nu-blue">08</p>
                        <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-nu-text-secondary">
                            Products
                        </p>
                    </div>
                    <div className="rounded-3xl border-2 border-nu-border bg-nu-bg p-5">
                        <p className="text-2xl font-bold text-nu-blue">06</p>
                        <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-nu-text-secondary">
                            Categories
                        </p>
                    </div>
                    <div className="rounded-3xl border-2 border-nu-border bg-nu-bg p-5">
                        <p className="text-2xl font-bold text-nu-blue">24</p>
                        <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-nu-text-secondary">
                            Orders
                        </p>
                    </div>
                    <div className="rounded-3xl border-2 border-nu-border bg-nu-bg p-5">
                        <p className="text-2xl font-bold text-nu-blue">03</p>
                        <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-nu-text-secondary">
                            Pickup Slots
                        </p>
                    </div>
                </div>
            </section>

            <section className="border-y-2 border-nu-border bg-nu-surface px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
                <div className="mb-6">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-nu-text-secondary">
                        Shop Sections
                    </p>
                    <h2 className="mt-2 text-2xl font-semibold text-nu-text">Simple store cards</h2>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                    <article className="rounded-3xl border-2 border-nu-border bg-nu-bg p-4 shadow-sm transition hover:shadow-md hover:border-nu-blue/30">
                        <div className="flex aspect-4/3 items-center justify-center overflow-hidden rounded-[1.25rem] bg-nu-bg">
                            <img src={categ1} alt="Daily Essentials" className="h-full w-full object-cover" />
                        </div>
                        <h3 className="mt-4 text-lg font-semibold text-nu-text">Daily Essentials</h3>
                        <p className="mt-3 text-sm leading-6 text-nu-text-secondary">
                            Bags, tumblers, lanyards, and items used every school day.
                        </p>
                        <Button to="/products" className="mt-4" variant="primary">View Products</Button>
                    </article>

                    <article className="rounded-3xl border-2 border-nu-border bg-nu-bg p-4 shadow-sm transition hover:shadow-md hover:border-nu-blue/30">
                        <div className="flex aspect-4/3 items-center justify-center overflow-hidden rounded-[1.25rem] bg-nu-bg">
                            <img src={categ2} alt="Study Supplies" className="h-full w-full object-cover" />
                        </div>
                        <h3 className="mt-4 text-lg font-semibold text-nu-text">Study Supplies</h3>
                        <p className="mt-3 text-sm leading-6 text-nu-text-secondary">
                            Notes, desk tools, and study kits for class and review weeks.
                        </p>
                        <Button to="/products" className="mt-4" variant="primary">Shop Supplies</Button>
                    </article>

                    <article className="rounded-3xl border-2 border-nu-border bg-nu-bg p-4 shadow-sm transition hover:shadow-md hover:border-nu-blue/30">
                        <div className="flex aspect-4/3 items-center justify-center overflow-hidden rounded-[1.25rem] bg-nu-bg">
                            <img src={categ3} alt="Campus Apparel" className="h-full w-full object-cover" />
                        </div>
                        <h3 className="mt-4 text-lg font-semibold text-nu-text">Campus Apparel</h3>
                        <p className="mt-3 text-sm leading-6 text-nu-text-secondary">
                            Comfortable pieces for class days, commute days, and weekends.
                        </p>
                        <Button to="/products" className="mt-4" variant="primary">
                            View Apparel
                        </Button>
                    </article>
                </div>
            </section>
        </div>
    );
};

export default HomePage;

