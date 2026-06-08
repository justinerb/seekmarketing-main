import React, {useState} from "react";
import {Link} from "gatsby";

/**
 * @typedef breadcrumbOptions
 * @property homeLabel Defaults to 'Home'
 * @property disableLastLink Last link is not clickable
 * @property crumbSeparator Separator defaults to ' / '
 * @property replaceWord Array
 * @property crumbLabelUpdates Object
 * @property style Breadcrumb Style
 */

/**
 * Breadcrumb
 *
 * @param {location} location
 * @param {string} crumbLabel
 * @param {string} className
 * @param {breadcrumbOptions} options
 * @returns {React.JSX.Element}
 * @constructor
 */
export const Breadcrumb = ({ location, crumbLabel, className, options = {} }) => {
  options = {
    homeLabel: 'Home',
    disableLastLink: true,
    crumbSeparator: ' / ',
    replaceWord: [
      [/ ppc /gi, ' PPC '],
      [/ pr /gi, ' PR ']
    ],
    crumbLabelUpdates: [
      {
        pathname: '/digital-marketing-blog',
        crumbLabel: 'Articles',
      },
      {
        pathname: '/services',
        pathname2: '/digital-marketing-services',
        crumbLabel: 'Services',
      },
      {
        pathname: '/articles',
        pathname2: '/digital-marketing-blog',
        crumbLabel: 'Articles',
      }
    ],
    ...options
  };

  const pathParts = location.pathname.split('/').filter(part => part !== '');
  const breadcrumbs = [];
  let currentPath = '';

  // Add the home link (optional)
  breadcrumbs.push({ crumbLabel: options.homeLabel, pathname: '/' });

  // Iterate through path parts to build breadcrumbs
  for (let i = 0, max = pathParts.length; i < max; i++) {
    currentPath += `/${pathParts[i]}`;

    // Search from crumbLabelUpdates
    const crumb = Array.from(options.crumbLabelUpdates).find(crumb => crumb.pathname === currentPath);
    const pathname = (i === max - 1 && options.disableLastLink) ? null : crumb?.pathname2 || crumb?.pathname || currentPath;
    let label = (i === max - 1 && !!crumbLabel) ? crumbLabel : crumb?.crumbLabel || capitalizeWords(pathParts[i].replace(/-/g, ' '));

    // Search replacement
    Array.from(options.replaceWord).forEach(t => label = label.replace(t[0], t[1]));

    breadcrumbs.push({
      crumbLabel: label,
      pathname,
    });
  }

  return (
    <nav className={`breadcrumb ${className}`}>
      <ol className="breadcrumb__list">
        {breadcrumbs.map((crumb, i) => (
          <li key={i} className="breadcrumb__item">
            {options.disableLastLink && crumb.pathname === null ? (
              <span className='breadcrumb__disabled'>{crumb.crumbLabel}</span>
            ) : (
              <Link to={crumb.pathname} className="breadcrumb__link">{crumb.crumbLabel}</Link>
            )}
            {i < breadcrumbs.length - 1 && (
              <span className='breadcrumb__separator'>{options.crumbSeparator}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
};

const capitalizeWords = (str) => {
  return str
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}
