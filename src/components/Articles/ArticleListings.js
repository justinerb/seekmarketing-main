import React from "react";
import ArticleCard from "./ArticleCard";
import { useState } from "react";

const ArticleListings = ({ ItemPerPage = 6, data, categories }) => {
  // *********************
  //  FILTER & SORT & PAGINATION VARIABLES
  // *********************
  const [filteredBy, setFilteredBy] = useState("");
  const filteredList =
    filteredBy === ""
      ? data
      : filteredBy === "all"
      ? data
      : data.filter((article) => article.categoryslug === filteredBy);

  function handleChange(event) {
    setFilteredBy(event.target.value);
  }

  const [sortedBy, setSortedBy] = useState('date');
  const sortedList =
    sortedBy === ""
      ? filteredList
      : (sortedBy === "date"
      ? filteredList.sort((a, b) => {
          return new Date(b.date).getTime() - new Date(a.date).getTime();
        })
      : (sortedBy === "category")
      ? filteredList.sort((a, b) => {
          return String(a.category).toLocaleLowerCase().localeCompare(String(b.category).toLocaleLowerCase())
        })
      : filteredList.sort((a, b) =>
          String(b.title).toLocaleLowerCase().localeCompare(String(a.title).toLocaleLowerCase())
        ));

  function handleSortChange(event) {
    setSortedBy(event.target.value);
  }

  const [currentLimit, setCurrentLimit] = useState(ItemPerPage);
  const lastIndex = 1 * currentLimit;
  const firstIndex = lastIndex - currentLimit;
  const list = sortedList.slice(firstIndex, lastIndex);
  // *********************

  return (
    <div className="md:px-[50px] sm:px-10 px-5 pb-40 flex flex-col items-center">
      <div className="w-full flex flex-wrap sm:flex-row flex-col justify-end gap-[30px]">
        <div className="sm:w-fit w-full h-fit relative">
          <select
            name="category"
            id="category"
            className="pl-[30px] pr-[50px] py-[10px] border border-[#9EA0A2] appearance-none sm:w-fit w-full"
            value={filteredBy}
            onChange={handleChange}
          >
            <option value="" disabled selected>
              Filter By Category
            </option>
            <option value="all">All</option>
            {categories.map((category, index) => {
              return (
                <option key={index} value={category.slug}>
                  {category.name}
                </option>
              );
            })}
            {/* <option value="0">Category 1</option>
            <option value="1">Category 2</option>
            <option value="2">Category 3</option>
            <option value="3">Category 4</option> */}
          </select>
          <span className="absolute h-full top-0 right-[25px] flex items-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="15"
              height="11"
              viewBox="0 0 15 11"
            >
              <path
                id="Polygon_3"
                data-name="Polygon 3"
                d="M7.5,0,15,11H0Z"
                transform="translate(15 11) rotate(180)"
                fill="#6f7b8a"
              />
            </svg>
          </span>
        </div>
        <div className="sm:w-fit w-full h-fit relative">
          <select
            name="sort"
            id="sort"
            className="pl-[30px] pr-[50px] py-[10px] border border-[#9EA0A2] appearance-none sm:w-fit w-full"
            value={sortedBy}
            onInput={handleSortChange}
          >
            <option value="" disabled selected>
              Sort by
            </option>
            <option value="date">Sort by Date</option>
            <option value="title">Sort by Title</option>
            <option value="category">Sort by Category</option>
          </select>
          <span className="absolute h-full top-0 right-[25px] flex items-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="15"
              height="11"
              viewBox="0 0 15 11"
            >
              <path
                id="Polygon_3"
                data-name="Polygon 3"
                d="M7.5,0,15,11H0Z"
                transform="translate(15 11) rotate(180)"
                fill="#6f7b8a"
              />
            </svg>
          </span>
        </div>
      </div>
      <div className="flex flex-col pb-[15px] min-h-[35px]">
        {/* FILTER AND SORT RESULT TEXT HERE */}
      </div>
      {list.length > 0 
        ? (
        <div className="grid justify-items-center md:gap-[40px] gap-4 lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 pb-[100px]">
         {list.map((article, index) => {
            return <ArticleCard key={index} data={article}></ArticleCard>;
          })}
        </div>
        ) : (
          <div className="w-full text-center block p-20">
            <p className="">No items to show right now.</p>
          </div>
        )
      }

      <button
        className={`text-_1626 text-seekblack px-[50px] py-[17px] border border-seekblack rounded-[20px] w-fit ${
          list.length < currentLimit ? `hidden` : ``
        }`}
        onClick={() => {
          setCurrentLimit((limit) => limit + ItemPerPage);
        }}
      >
        Load More
      </button>
    </div>
  );
};

export default ArticleListings;
