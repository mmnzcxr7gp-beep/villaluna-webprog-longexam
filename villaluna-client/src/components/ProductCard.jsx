import Button from './Button';

const ProductCard = ({ product, index }) => {
  return (
    <article className="flex flex-col rounded-3xl border-2 border-nu-border bg-nu-surface p-4 shadow-sm transition hover:shadow-md hover:border-nu-blue/30">
      <div className="flex aspect-4/3 items-center justify-center overflow-hidden rounded-[1.25rem] bg-nu-bg">
        <img src={product.image} alt={product.title} className="h-full w-full object-cover" />
      </div>
      <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-nu-text-secondary">
        {product.category} {String(index + 1).padStart(2, '0')}
      </p>
      <h3 className="mt-2 text-lg font-semibold text-nu-text">{product.title}</h3>
      <p className="mt-2 text-base font-bold text-nu-blue">{product.price}</p>
      <p className="mt-3 text-sm leading-6 text-nu-text-secondary">
        {product.content[0].substring(0, 120)}...
      </p>
      <Button to={`/products/${product.name}`} className="mt-auto">View Product</Button>
    </article>
  );
};

export default ProductCard;

