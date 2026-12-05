import { Link } from "react-router";
import { categories, shop } from "../content/catalog";
import { paths } from "../content/paths";
import { shell } from "../content/shell";
import { logo } from "../ui";

const { footer } = shell;
const heading = "mb-3.5 text-11.5 font-medium tracking-14";
const link = "block py-1 text-12.5 text-mute transition-text duration-300 hover:text-ink";

export function Footer() {
  return (
    <footer className="mt-foot overflow-hidden border-t border-line">
      <div className="mx-auto grid max-w-bar grid-cols-footer gap-8 px-gut pt-16 pb-12 max-md:grid-cols-two max-md:gap-x-6 max-md:gap-y-8">
        <div className="max-md:col-span-full">
          <div className={logo}>{shop.name}</div>
          <p className="mt-2.5 text-12.5">{shop.tagline}</p>
          <p className="mt-2.5 text-12.5 text-mute">{footer.address}</p>
        </div>
        <div>
          <h3 className={heading}>{footer.shopping}</h3>
          {categories.map((category) => (
            <Link key={category.id} className={link} to={paths.list(`cat=${category.id}`)}>
              {category.name}
            </Link>
          ))}
          <Link className={link} to={paths.list("sale=1")}>
            {footer.sale}
          </Link>
        </div>
        <div>
          <h3 className={heading}>{footer.guide.title}</h3>
          {footer.guide.links.map((item) => (
            <Link key={item.hash} className={link} to={paths.guide(item.hash)}>
              {item.label}
            </Link>
          ))}
        </div>
        <div>
          <h3 className={heading}>{footer.account.title}</h3>
          {footer.account.links.map((item) => (
            <Link key={item.label} className={link} to={item.to}>
              {item.label}
            </Link>
          ))}
        </div>
      </div>
      <div className="mx-auto flex max-w-bar flex-wrap justify-between gap-4 border-t border-line px-gut py-4.5 text-11 text-mute">
        <span>{footer.copy}</span>
        <span>{footer.photos}</span>
      </div>
    </footer>
  );
}
