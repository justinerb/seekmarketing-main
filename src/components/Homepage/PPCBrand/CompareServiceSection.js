import React from "react"

const TickIcon = ({ size = 64, color = '#13c316' }) => {
  return (
    <svg width={`${size}px`} height={`${size}px`} viewBox="-6 -6 36.00 36.00" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path d="M4.89163 13.2687L9.16582 17.5427L18.7085 8" stroke={color} stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path> </g></svg>
  );
};

const XIcon = ({ size = 64, color = '#d40202' }) => {
  return (
    <svg width={`${size}px`} height={`${size}px`} viewBox="0 0 24.00 24.00" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="#000000" stroke-width="0.00024000000000000003">
      <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
      <g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g>
      <g id="SVGRepo_iconCarrier">
        <path fill-rule="evenodd" clip-rule="evenodd" d="M16.9498 8.46447C17.3404 8.07394 17.3404 7.44078 16.9498 7.05025C16.5593 6.65973 15.9261 6.65973 15.5356 7.05025L12.0001 10.5858L8.46455 7.05025C8.07402 6.65973 7.44086 6.65973 7.05033 7.05025C6.65981 7.44078 6.65981 8.07394 7.05033 8.46447L10.5859 12L7.05033 15.5355C6.65981 15.9261 6.65981 16.5592 7.05033 16.9497C7.44086 17.3403 8.07402 17.3403 8.46455 16.9497L12.0001 13.4142L15.5356 16.9497C15.9261 17.3403 16.5593 17.3403 16.9498 16.9497C17.3404 16.5592 17.3404 15.9261 16.9498 15.5355L13.4143 12L16.9498 8.46447Z" fill={color}></path>
      </g>
    </svg>
  );
};

const ComparerServiceSection = ({ header, content, iconSize = 64, leftList, rightList, leftTitle = 'Seek Marketing Partners', leftContent, rightTitle = 'Typical White Label Providers', rightContent, leftBG = 'bg-seekred', rightBG = 'bg-seekblack' }) => {
  return (
    <section className="xl:max-w-screen-3xl xl:m-auto">
      <div className='px-8 py-20 md:px-10 1024:px-8 lg:px-10 lg:py-10 2xl:my-5 2xl:px-20'>
        <div className="grid text-center justify-center pb-10">
          <h2 className="text-_3646 text-seekblue text-center font-farnham-text">
            {header ? header : "Not All White Label PPC Partners Are Equal"}
          </h2>
          <p className="my-4 font-poppins text-_1626 text-center max-w-screen-1440">
            {content ? content : "We deliver cross-platform PPC as a performance-driven team and specialist SEM agency, not a generic marketing firm, but a growth partner for big brands and for small businesses that want scalable results."}
          </p>
        </div>
        <div className="grid grid-cols-1 1024:grid-cols-2 gap-10 justify-stretch items-center">
          <div className={`rounded-3xl h-full w-full px-8 py-20 md:px-10 1024:px-8 lg:px-10 1024:py-10 2xl:px-20 ${leftBG}`}>
            <h3 className='text-_2426 text-white text-center font-poppins'>{leftTitle}</h3>
            <p className="my-8 font-poppins text-white text-_1826 text-left max-w-screen-1440">
              {leftContent ? leftContent : ""}
            </p>
            <table className="border-0">
              <tbody>
                {leftList && leftList.length > 0 && leftList.map((item, index) => (
                  <tr key={index} className="pb-4">
                    <td className="align-top">
                      <TickIcon size={iconSize} />
                    </td>
                    <td className="text-white py-[5px] text-_1826 [&_a]:!text-seekred [&_a]:!hover:!underline">
                      <span dangerouslySetInnerHTML={{ __html: item?.content }}></span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className={`rounded-3xl h-full w-full px-8 py-20 md:px-10 1024:px-8 lg:px-10 1024:py-10 2xl:px-20 ${rightBG}`}>
            <h3 className='text-_2426 text-white text-center font-poppins'>{rightTitle}</h3>
            <p className="my-8 font-poppins text-white text-_1826 text-left max-w-screen-1440">
              {rightContent ? rightContent : ""}
            </p>
            <table className="border-0">
              <tbody>
                {rightList && rightList.length > 0 && rightList.map((item, index) => (
                  <tr key={index} className="pb-4">
                    <td className="align-top">
                      <XIcon size={iconSize} />
                    </td>
                    <td className="text-white py-[5px] text-_1826 [&_a]:!text-seekred [&_a]:!hover:!underline">
                      <span dangerouslySetInnerHTML={{ __html: item?.content }}></span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ComparerServiceSection;