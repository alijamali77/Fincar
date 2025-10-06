import { useEffect, useState } from "react";
import { useQuery } from "react-query";
import separateNumber from "@/src/func/separateNumber";
import { handlePay } from "@/src/func/handlePay";
import Td from "./CompareQuote/Table/Td";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faBook,
  faCheck,
  faChevronRight,
  faSyncAlt,
  faTimes,
  faTrash,
} from "@fortawesome/free-solid-svg-icons";
import Text6 from "./Common/Typography/Text6";
import CardCars from "./CompareQuote/CardCars";
import Back from "./Common/Back";
import Subtitle2 from "./Common/Typography/Subtitle2";
import Text3 from "./Common/Typography/Text3";
import Title from "./Common/Typography/Title";
import Text5 from "./Common/Typography/Text5";
import Text4Bold from "./Common/Typography/Text4Bold";
import ChooseModal from "./CompareQuote/ChooseModal";
import { set } from "date-fns";
import RemoveModal from "./CompareQuote/RemoveModal";
import { useRouter } from "next/router";
import Link from "next/link";
import CompareTable from "./CompareQuote/CompartTable";
import Sidebar from "./CompareQuote/Sidebar";
import Header from "./CompareQuote/Header";
import compareQuote from "@/src/hooks/compareQuote";
import RedirectWrap from "./Common/RedirectWrap";
import ModalLoading from "./Common/ModalLoading";

function CompareQuote() {
  const [quote1, setQuote1] = useState(null);
  const [quote2, setQuote2] = useState(null);
  const [chooseModal, setChooseModal] = useState(false);
  const [removeModal, setRemoveModal] = useState(false);
  const [listCars, setListCars] = useState();
  const [id1, setId1] = useState(null);
  const [id2, setId2] = useState(null);
  const [height1, setHeight1] = useState();
  const [height2, setHeight2] = useState();
  const [idCompare, setIdCompare] = useState(1);
  const router = useRouter();
  const [isFirstChoose, setIsFirstChoose] = useState(true);
  const [quotes, setQuotes] = useState(null);
  const { id } = router.query;

  const { data: data1, isLoading, error: error1 } = compareQuote();

  // const {
  //   data: data2,
  //   isLoading: isLoading2,
  //   error: error2,
  //   refetch,
  // } = useQuery("compare_quote_2", async (id) => {
  //   if (id) {
  //     const res = await fetch(
  //       `${process.env.NEXT_PUBLIC_LOCAL_BACKEND_URL}/compare-quotes/${id}`,
  //       {
  //         method: "GET",
  //         headers: {
  //           "content-type": "appliction/json",
  //           accept: "appliction/json",
  //           authorization: "Bearer " + token,
  //         },
  //       }
  //     );

  //     if (!res.ok) {
  //       throw new Error("Network response was not ok");
  //     }

  //     const data = await res.json();

  //     console.log("quote2");
  //     return res.json();
  //   }
  // });

  useEffect(() => {
    if (data1) {
      const quotes = data1.data;
      if (id) {
        for (let key1 in quotes) {
          for (let key2 in quotes[key1]) {
            if (quotes[key1][key2] === Number(id)) {
              setQuote1(quotes[key1]);
            }
          }
        }
        setQuotes(data1.data);
        setListCars(data1?.data?.car_list);
        setId1(id);
      } else {
        setQuote1(data1?.data?.first_car);
        setQuotes(data1.data);
        setListCars(data1?.data?.car_list);
      }
    }
  }, [data1, id]);

  useEffect(() => {
    if (id1 !== null) {
      for (let key1 in quotes) {
        for (let key2 in quotes[key1]) {
          if (quotes[key1][key2] === id1) {
            setQuote1(quotes[key1]);
          }
        }
      }
    }
  }, [id1]);

  useEffect(() => {
    if (id2 !== null) {
      for (let key1 in quotes) {
        for (let key2 in quotes[key1]) {
          if (quotes[key1][key2] === id2) {
            setQuote2(quotes[key1]);
          }
        }
      }
    }
  }, [id2]);

  useEffect(() => {
    if (quote1 === null) {
      setQuote1(quote2);
      setQuote2(null);
      setId1(id2);
    }

    if (quote2 === null) {
      setId2(null);
      setIsFirstChoose(true);
    } else {
      setIsFirstChoose(false);
    }

    function delayedExecution() {

      let element1 = document.getElementById("quote1");
      let element2 = document.getElementById("quote2");

      if (element1) {
        let height1 = element1.getBoundingClientRect();

        setHeight1(height1.height);
        if (element2) {
          let height2 = element2.getBoundingClientRect();
          setHeight2(height2.height);
        } else {
          console.error("Element with ID 'quote2' not found.");
        }
      }
    }
    setTimeout(delayedExecution, 20);
  }, [quote1, quote2]);

  return (
    <div className="border-b border-brandNeutral w-full">
      <div className="container">
        <div className="flex flex-col py-10 gap-5 lg:gap-10">
          <Header />
          <Title className="text-brandBlue  " responsive>
            Compare Quotes
          </Title>
          <RedirectWrap>
            <div className="flex">
              <Sidebar
                quote1={quote1}
                quote2={quote2}
                setIdCompare={setIdCompare}
                setChooseModal={setChooseModal}
                setRemoveModal={setRemoveModal}
              />
              <CompareTable
                quote1={quote1}
                quote2={quote2}
                height1={height1}
                height2={height2}
              />
            </div>
          </RedirectWrap>
        </div>
        <ChooseModal
          open={chooseModal}
          close={() => setChooseModal(false)}
          listCars={listCars?.filter(
            (item) => item.id !== +id1 && item.id !== +id2
          )}
          setId={idCompare === 1 && !isFirstChoose ? setId1 : setId2}
          id1={id1}
          id2={id2}
          carName={
            idCompare === 1
              ? quote1?.make_model_variant_name
              : quote2?.make_model_variant_name
          }
          carId={idCompare === 1 ? quote1?.id : quote2?.id}
        />
        <RemoveModal
          close={() => setRemoveModal(false)}
          open={removeModal}
          quote={idCompare === 1 ? quote1 : quote2}
          setQuote={idCompare === 1 ? setQuote1 : setQuote2}
        />
        <ModalLoading open={isLoading} close={isLoading} />
      </div>
    </div>
  );
}

export default CompareQuote;
