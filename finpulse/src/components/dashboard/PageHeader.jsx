import { Link } from "react-router-dom";
import "./PageHeader.css";

function PageHeader({ title, subtitle = "", breadcrumbs = [], children }) {
  return (
    <header className="page-header">
      <div className="page-header__text">
        {breadcrumbs.length > 0 && (
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <ol>
              {breadcrumbs.map((crumb, index) => {
                const isLast = index === breadcrumbs.length - 1;

                return (
                  <li key={`${crumb.label}-${index}`}>
                    {crumb.route && !isLast ? (
                      <Link to={crumb.route}>{crumb.label}</Link>
                    ) : (
                      <span aria-current={isLast ? "page" : undefined}>
                        {crumb.label}
                      </span>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>
        )}

        <h1>{title}</h1>

        {subtitle && <p className="page-header__subtitle">{subtitle}</p>}
      </div>

      {children && <div className="page-header__actions">{children}</div>}
    </header>
  );
}

export default PageHeader;
