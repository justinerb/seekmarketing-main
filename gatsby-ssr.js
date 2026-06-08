import React from "react";

const HeadComponents = [
  // <link
  //   key="seekfonts"
  //   rel="stylesheet preload prefetch"
  //   href="https://use.typekit.net/bur4esj.css"
  //   as="style"
  //   type="text/css"
  //   crossOrigin="anonymous"
  // />,
  <link
    rel="import"
    href="https://fonts.googleapis.com/css2?family=Manrope:wght@200..800&display=swap"
    async
  />,
  <meta
    name="google-site-verification"
    content="IEFGvXpfM_lQ1q5YIgjwE2FaXwvBokJFa8HrQ0ATU4w"
  />,
  <meta name="p:domain_verify" content="8ae3ce8b4a571fd4fbdc2b3f7ab65a4f" />,
  <script
    nowprocket="true"
    nitro-exclude="true"
    type="text/javascript"
    id="sa-dynamic-optimization"
    data-uuid="7e8a8c4b-bb4c-44d4-bbde-f2d3a3b4a957"
    src="data:text/javascript;base64,dmFyIHNjcmlwdCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoInNjcmlwdCIpO3NjcmlwdC5zZXRBdHRyaWJ1dGUoIm5vd3Byb2NrZXQiLCAiIik7c2NyaXB0LnNldEF0dHJpYnV0ZSgibml0cm8tZXhjbHVkZSIsICIiKTtzY3JpcHQuc3JjID0gImh0dHBzOi8vc21wY2xpZW50ZGFzaGJvYXJkLnNlZWttYXJrZXRpbmdwYXJ0bmVycy5jb20vc2NyaXB0cy9keW5hbWljX29wdGltaXphdGlvbi5qcyI7c2NyaXB0LmRhdGFzZXQudXVpZCA9ICI3ZThhOGM0Yi1iYjRjLTQ0ZDQtYmJkZS1mMmQzYTNiNGE5NTciO3NjcmlwdC5pZCA9ICJzYS1keW5hbWljLW9wdGltaXphdGlvbi1sb2FkZXIiO2RvY3VtZW50LmhlYWQuYXBwZW5kQ2hpbGQoc2NyaXB0KTs="
  ></script>,
];

const onRenderBody = ({ setHeadComponents }) => {
  setHeadComponents(HeadComponents);
};

export { onRenderBody };
