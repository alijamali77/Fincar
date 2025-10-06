import {
  faChevronLeft,
  faChevronRight,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useEffect, useState } from "react";

function Pagination({ pages, currentPage, handlePage, setCurrentPage }) {
  const [current, setCurrent] = useState(1);

  const [fivePages, setFivePages] = useState([]);

  let tenPages = [];
  for (let i = 1; i <= 10; i++) {
    tenPages.push(i);
  }

  useEffect(() => {
    setFivePages([1, 2, 3, 4, 5]);
  }, []);

  useEffect(() => {
    setCurrentPage(current);
    let five = [];
    if (fivePages[4] <= current) {
      [...Array(5)].map((_, index) => five.push(current + index));
    } else if (fivePages[0] >= current) {
      [...Array(5)].map((_, index) => five.push(current - index));
    }
    if (five.length !== 0) {
      setFivePages(five);
    }
  }, [current]);

  const handlePrev = () => {
    if (current <= (pages?.length || pages) - 5) {
      setCurrent(current - 5);
    } else {
      setCurrent(current - 1);
    }
  };

  const handleNext = () => {
    if (current < 5) {
      setCurrent(current + 1);
    } else {
      setCurrent(current + 5);
    }
  };

  if ((pages?.length || pages) < 10 )
    return (
      <div className="mt-10 flex justify-start items-center gap-4">
        {[...Array(pages?.length || pages)]?.map((_, index) => (
          <button
            className={`${
              current === index + 1
                ? "text-brandBlue  text-20px"
                : "text-brandGray-100 text-16px"
            } font-bold`}
            onClick={() => setCurrent(index + 1)}
          >
            {index + 1}
          </button>
        ))}
      </div>
    );

  return (
    <div className="mt-10 flex justify-start items-center gap-4">
      {/* {current > 5 && (
        <button
          className="flex items-center text-16px font-thin text-brandGray-100 gap-2 rounded-4px border border-white hover:border-brandBlue hover:text-brandBlue py-1 px-2"
          onClick={handlePrev}
        >
          <FontAwesomeIcon icon={faChevronLeft} className="text-16px  mb-1" />
          <span>Prev</span>
        </button>
      )} */}

      {current < 5 ? (
        <>
          {[...Array(5)]?.map((_, index) => (
            <button
              className={`${
                current === index + 1
                  ? "text-brandBlue  text-20px"
                  : "text-brandGray-100 text-16px"
              } font-bold`}
              onClick={() => setCurrent(index + 1)}
            >
              {index + 1}
            </button>
          ))}

          <span className="text-brandGray-100 text-24px tracking-5">...</span>

          {[...Array(1)]?.map((_, index) => (
            <button
              className={`${
                current === index
                  ? "text-brandBlue  text-20px"
                  : "text-brandGray-100 text-16px"
              } font-bold`}
              onClick={() => setCurrent((pages?.length || pages) - index)}
            >
              {(pages?.length || pages) - index}
            </button>
          ))}

          <button
            className="flex items-center text-16px font-thin text-brandGray-100 gap-2 rounded-4px border border-white hover:border-brandBlue hover:text-brandBlue py-1 px-2"
            onClick={handleNext}
          >
            <span>Next</span>
            <FontAwesomeIcon
              icon={faChevronRight}
              className="text-16px  mb-1"
            />
          </button>
        </>
      ) : current <= (pages?.length || pages) - 5 ? (
        <>
          <button
            className="flex items-center text-16px font-thin text-brandGray-100 gap-2 rounded-4px border border-white hover:border-brandBlue hover:text-brandBlue py-1 px-2"
            onClick={handlePrev}
          >
            <FontAwesomeIcon icon={faChevronLeft} className="text-16px  mb-1" />
            <span>Prev</span>
          </button>
          <button
            className={`
             text-brandGray-100 text-16px
         font-bold`}
            onClick={() => setCurrent(1)}
          >
            1
          </button>
          <span className="text-brandGray-100 text-24px tracking-5">...</span>
          {fivePages?.map((page) => (
            <button
              className={`${
                current === page
                  ? "text-brandBlue  text-20px"
                  : "text-brandGray-100 text-16px"
              } font-bold`}
              onClick={() => setCurrent(page)}
            >
              {page}
            </button>
          ))}
          <span className="text-brandGray-100 text-24px tracking-5">...</span>
          {[...Array(1)]?.map((_, index) => (
            <button
              className={`${
                current === index
                  ? "text-brandBlue  text-20px"
                  : "text-brandGray-100 text-16px"
              } font-bold`}
              onClick={() => setCurrent((pages?.length || pages) - index)}
            >
              {(pages?.length || pages) - index}
            </button>
          ))}
          <button
            className="flex items-center text-16px font-thin text-brandGray-100 gap-2 rounded-4px border border-white hover:border-brandBlue hover:text-brandBlue py-1 px-2"
            onClick={handleNext}
          >
            <span>Next</span>
            <FontAwesomeIcon
              icon={faChevronRight}
              className="text-16px  mb-1"
            />
          </button>
        </>
      ) : (
        <>
          <button
            className="flex items-center text-16px font-thin text-brandGray-100 gap-2 rounded-4px border border-white hover:border-brandBlue hover:text-brandBlue py-1 px-2"
            onClick={handlePrev}
          >
            <FontAwesomeIcon icon={faChevronLeft} className="text-16px  mb-1" />
            <span>Prev</span>
          </button>
          <button
            className={`
             text-brandGray-100 text-16px
         font-bold`}
            onClick={() => setCurrent(1)}
          >
            1
          </button>
          <span className="text-brandGray-100 text-24px tracking-5">...</span>
          {[...Array(5)]?.map((_, index) => (
            <button
              className={`${
                current === (pages?.length || pages) - 4 + index
                  ? "text-brandBlue  text-20px"
                  : "text-brandGray-100 text-16px"
              } font-bold`}
              onClick={() => setCurrent((pages?.length || pages) - 4 + index)}
            >
              {(pages?.length || pages) - 4 + index}
            </button>
          ))}
        </>
      )}

      {/* {current < pages?.length - 5 && (
        <button
          className="flex items-center text-16px font-thin text-brandGray-100 gap-2 rounded-4px border border-white hover:border-brandBlue hover:text-brandBlue py-1 px-2"
          onClick={handleNext}
        >
          <span>Next</span>
          <FontAwesomeIcon icon={faChevronRight} className="text-16px  mb-1" />
        </button>
      )} */}
    </div>
  );
}

export default Pagination;
