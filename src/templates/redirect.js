import React, { useEffect } from "react";
import { navigate } from "gatsby";

export default function RedirectPage({ pageContext }) {
  const toPath = pageContext?.toPath || "/";

  useEffect(() => {
    navigate(toPath, { replace: true });
  }, [toPath]);

  return <p>Redirecting...</p>;
}

export const Head = ({ pageContext }) => {
  const toPath = pageContext?.toPath || "/";

  return (
    <>
      <meta httpEquiv="refresh" content={`0;url=${toPath}`} />
      <link rel="canonical" href={toPath} />
      <title>Redirecting...</title>
    </>
  );
};
