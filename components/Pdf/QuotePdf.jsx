import React, { useEffect, useState } from "react";
import {
  Page,
  Text,
  View,
  Document,
  StyleSheet,
  Image,
  Font,
} from "@react-pdf/renderer";
import separateNumber from "@/src/func/separateNumber";
import splitName from "@/src/func/splitName";
import { base_path } from "@/src/enviroments";
import axios from "axios";

Font.register({
  family: "Roboto",
  fonts: [
    { src: `${base_path}/Font/Roboto/Roboto-Bold.ttf`, fontWeight: 700 },
    {
      src: `${base_path}/Font/Roboto/Roboto-Black.ttf`,
      fontWeight: 900,
    },
    {
      src: `${base_path}/Font/Roboto/Roboto-Light.ttf`,
      fontWeight: 300,
    },
    {
      src: `${base_path}/Font/Roboto/Roboto-Medium.ttf`,
      fontWeight: 500,
    },
    {
      src: `${base_path}/Font/Roboto/Roboto-Regular.ttf`,
      fontWeight: 400,
    },
    {
      src: `${base_path}/Font/Roboto/Roboto-Thin.ttf`,
      fontWeight: 100,
    },
  ],
});

// Create styles
const styles = StyleSheet.create({
  page: {
    flexDirection: "row",
    backgroundColor: "white",
    marginLeft: "auto",
    marginRight: "auto",
    padding: 20,
    flexDirection: "column",
    gap: 30,
    fontFamily: "Roboto",
  },
  section: {
    flexDirection: "row",
    justifyContent: "space-between",
    border: "black",
    borderStyle: "solid",
    borderWidth: "1px",
    padding: 3,
    borderRadius: 5,
    color: "black",
  },
  shadow: {
    position: "absolute",
    border: "blue",
    borderStyle: "solid",
    borderWidth: "1px",
    top: 2,
  },
  title: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  logo: {
    width: 200,
  },
  titleSectionRight: {
    flexDirection: "column",
    gap: 10,
  },
  titleH1: {
    fontSize: 16,
    fontWeight: 500,
    color: "#001B3C",
    // fontFamily: "Roboto",
  },
  titleP1: {
    fontSize: 14,
    fontWeight: 500,
    color: "#8E9192",
  },
  novatedLeaseQuote: {
    flexDirection: "row",
    gap: 24,
  },
  novatedLeaseQuoteLeft: {
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    width: "40%",
    gap: 10,
  },
  novatedLeaseQuoteRight: {
    flexDirection: "column",
    gap: 10,

    width: 300,
  },
  carImage: {
    width: 150,
    borderRadius: 4,
  },
  carNameSection: {
    flexDirection: "column",
    alignContent: "center",
    justifyContent: "center",
    width: "100%",
    gap: 8,
  },
  carName: {
    fontWeight: 500,
    color: "black",
    fontSize: 14,
    textAlign: "center",
  },
  carRRP: {
    textAlign: "center",
    width: "100%",
    fontSize: 10,
    fontWeight: 400,
    color: "#747878",
    textTransform: "uppercase",
  },
  estimateSection: {
    backgroundColor: "#F8FAFA",
    flexDirection: "column",
    gap: 10,
    backgroundColor: "#F8FAFA",
    borderRadius: 8,
    padding: 20,
    position: "relative",
  },
  estimateSpendSection: {
    flexDirection: "column",
    gap: 20,
    width: "100%",
  },
  youSaveSection: {
    flexDirection: "row",
    width: "100%",
    alignItems: "center",
    justifyContent: "space-between",
  },
  youSave: {
    fontWeight: 500,
    // lineHeight: 28,
    color: "#72787E",
    marginRight: 5,
    fontSize: 12,
  },
  youSaveAmount: {
    // flexGrow: 1,
    color: "black",
    fontSize: 18,
    // lineHeight: 52,
    fontWeight: 500,
    textAlign: "center",
  },
  perFortnight: {
    fontSize: 10,
    fontWeight: 500,
    color: "black",
    // letterSpacing: 0.15,
  },
  estimateText: {
    width: "100%",
    fontSize: 8,
    fontWeight: 400,
    color: "#72787E",
    // lineHeight: 16,
    textAlign: "center",
  },
  detailsSection: {
    flexDirection: "column",
    gap: 20,
  },
  quoteDetailsSection: {
    padding: 20,
    borderRadius: 8,
    gap: 15,
    flexDirection: "column",
    borderColor: "#e7e7e7",
    borderTopColor: "#f1f1f1",
    borderBottomColor: "#dbdbdb",
    borderStyle: "solid",
    borderWidth: 1.5,
    borderTopWidth: 1,
  },
  quoteDetailsTitle: {
    flexDirection: "row",
    gap: 10,
  },
  quoteDetailsIcon: {
    width: 15,
  },
  quoteDetailsText: {
    fontSize: 14,
    fontWeight: 500,
    color: "black",
  },
  lastUpdate: {
    textAlign: "center",
    fontSize: 8,
    fontWeight: 400,
    color: "#747878",
  },
  quoteSection: {
    flexDirection: "row",
    flexWrap: "wrap",
    columnGap: 5,
    rowGap: 20,
    justifyContent: "space-between",
  },
  field: {
    flexDirection: "row",
    // flexWrap: "wrap",
    justifyContent: "flex-start",
    gap: 5,
    textTransform: "capitalize",
  },
  fieldName: {
    fontSize: 8,
    fontWeight: 500,
    letterSpacing: 0.15,
    color: "black",
  },
  fieldValue: {
    fontSize: 8,
    fontWeight: 400,
    color: "#72787E",
    letterSpacing: 0.15,
  },
});

// Create Document Component
const QuotePdf = ({ infoPdf, imageUrl }) => {
  let [firstName, lastName] = splitName(infoPdf?.profile?.user?.name);

  const [date, setDate] = useState("");

  useEffect(() => {
    let date = new Date();
    let Day = date.getDate();
    let Month = date.getMonth();
    let Year = date.getFullYear();
    setDate(`${Day}/${Month + 1}/${Year}`);
  }, []);

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.title}>
          <Image src={`${base_path}/img/Logo/Logo.jpg`} style={styles.logo} />
          <View style={styles.titleSectionRight}>
            <Text style={styles.titleH1}>Export Preliminary Quote</Text>
            <Text style={styles.titleP1}>Export date {date}</Text>
          </View>
        </View>
        <View style={styles.novatedLeaseQuote}>
          <View style={styles.novatedLeaseQuoteLeft}>
            {imageUrl && (
              <Image src={imageUrl} width="150" style={styles.carImage} />
            )}
            <View style={styles.carNameSection}>
              <Text style={styles.carName}>
                {infoPdf?.lead?.make_model_variant_name}
              </Text>
              <Text style={styles.carRRP}>
                ${separateNumber(infoPdf?.lead?.msrp)} RRP
              </Text>
            </View>
          </View>
          <View style={styles.novatedLeaseQuoteRight}>
            <View style={styles.estimateSection}>
              <View style={styles.estimateSpendSection}>
                <View style={styles.youSaveSection}>
                  <Text style={styles.youSave}>You pay</Text>
                  <Text style={styles.youSaveAmount}>
                    ${separateNumber(infoPdf?.lead?.you_pay)}
                  </Text>
                  <Text style={styles.perFortnight}>Per fortnight</Text>
                </View>
                <View style={styles.youSaveSection}>
                  <Text style={styles.youSave}>You save</Text>
                  <Text style={styles.youSaveAmount}>
                    ${separateNumber(infoPdf?.lead?.you_save)}
                  </Text>
                  <Text style={styles.perFortnight}>over 5 years of lease</Text>
                </View>
              </View>
              <Text style={styles.estimateText}>
                Estimate includes finance, insurance, fuel and running costs.
              </Text>
              {infoPdf?.lead?.is_fbt && (
                <Image
                  src={`${base_path}/img/FBT3.png`}
                  style={{
                    width: "100",
                    position: "absolute",
                    bottom: "-9px",
                    right: "-15px",
                  }}
                />
              )}
            </View>
          </View>
        </View>
        <View style={styles.detailsSection}>
          <View style={styles.quoteDetailsSection}>
            <View
              style={{ flexDirection: "row", justifyContent: "space-between" }}
            >
              <View style={styles.quoteDetailsTitle}>
                <Image
                  src={`${base_path}/img/Icon/ballot_black.png`}
                  style={styles.quoteDetailsIcon}
                />
                <Text style={styles.quoteDetailsText}>Quote details</Text>
              </View>
              <Text style={styles.lastUpdate}>
                Last updated : {infoPdf?.last_updated}
              </Text>
            </View>
            <View style={styles.quoteSection}>
              <View style={styles.field}>
                <Text style={styles.fieldName}>Make :</Text>
                <Text style={styles.fieldValue}>
                  {infoPdf?.lead?.auto_make_name}
                </Text>
              </View>
              <View style={styles.field}>
                <Text style={styles.fieldName}>Model :</Text>
                <Text style={styles.fieldValue}>
                  {infoPdf?.lead?.auto_model_name}
                </Text>
              </View>
              <View style={styles.field}>
                <Text style={styles.fieldName}>
                  {infoPdf?.lead?.is_new ? "Variant :" : "Price :"}
                </Text>
                <Text style={styles.fieldValue}>
                  {" "}
                  {infoPdf?.lead?.is_new
                    ? infoPdf?.lead?.auto_variant_name
                    : infoPdf?.lead?.price}
                </Text>
              </View>
              <View style={styles.field}>
                <Text style={styles.fieldName}>Electric Vehicle :</Text>
                <Text style={styles.fieldValue}>
                  {infoPdf?.lead?.is_ev ? "Yes" : "No"}
                </Text>
              </View>
              <View style={styles.field}>
                <Text style={styles.fieldName}>Average Annual KMs :</Text>
                <Text style={styles.fieldValue}>TOYOTA</Text>
              </View>
              <View style={styles.field}>
                <Text style={styles.fieldName}>Salary (before tax) :</Text>
                <Text style={styles.fieldValue}>
                  {" "}
                  ${separateNumber(infoPdf?.lead?.salary)}
                </Text>
              </View>
            </View>
            <Text
              style={{
                fontSize: 10,
                fontWeight: 500,
                letterSpacing: 0.15,
                color: "black",
              }}
            >
              Advanced quote fields
            </Text>
            <View style={styles.quoteSection}>
              <View style={styles.field}>
                <Text style={styles.fieldName}>Term of lease (years) :</Text>
                <Text style={styles.fieldValue}>
                  {infoPdf?.lead?.term_of_lease}
                </Text>
              </View>
              <View style={styles.field}>
                <Text style={styles.fieldName}>Employer :</Text>
                <Text style={styles.fieldValue}>{infoPdf?.lead?.employer}</Text>
              </View>
              <View style={styles.field}>
                <Text style={styles.fieldName}>Employer Type :</Text>
                <Text style={styles.fieldValue}>
                  {infoPdf?.lead?.employer_type}
                </Text>
              </View>
              <View style={styles.field}>
                <Text style={styles.fieldName}>Length Employment :</Text>
                <Text style={styles.fieldValue}>
                  {infoPdf?.lead?.length_employment}
                </Text>
              </View>
            </View>
            <View style={styles.quoteSection}>
              <View style={styles.field}>
                <Text style={styles.fieldName}>Fuel Cost (per litre/kwh) :</Text>
                <Text style={styles.fieldValue}>
                  ${separateNumber(infoPdf?.lead?.fuel_cost)}
                </Text>
              </View>
              <View style={styles.field}>
                <Text style={styles.fieldName}>
                Servicing/Maintenance cost (annual) :
                </Text>
                <Text style={styles.fieldValue}>
                  ${separateNumber(infoPdf?.lead?.servicing_maintenance_cost)}
                </Text>
              </View>
              <View style={styles.field}>
                <Text style={styles.fieldName}>Tyres Cost (per set) :</Text>
                <Text style={styles.fieldValue}>
                  ${separateNumber(infoPdf?.lead?.annual_tires_cost)}
                </Text>
              </View>
            </View>
            <View style={styles.quoteSection}>
              <View style={styles.field}>
                <Text style={styles.fieldName}>
                Comprehensive Insurance Cost (annual) etc :
                </Text>
                <Text style={styles.fieldValue}>
                  ${separateNumber(infoPdf?.lead?.comprehensive_insurance_cost)}
                </Text>
              </View>
              <View style={styles.field}>
                <Text style={styles.fieldName}>Roadside Assistance :</Text>
                <Text style={styles.fieldValue}>
                  ${separateNumber(infoPdf?.lead?.roadside_assistance)}
                </Text>
              </View>
              <View style={styles.field}>
                <Text style={styles.fieldName}>Registration/CTP costs (annual) :</Text>
                <Text style={styles.fieldValue}>
                  {" "}
                  ${separateNumber(infoPdf?.lead?.registration_ctp_cost)}
                </Text>
              </View>
              <View style={styles.field}>
                <Text style={styles.fieldName}>Interest Rate :</Text>
                <Text style={styles.fieldValue}>
                  %{separateNumber(infoPdf?.lead?.interest_rate)}
                </Text>
              </View>
              <View style={styles.field}>
                <Text style={styles.fieldName}>Residual Value :</Text>
                <Text style={styles.fieldValue}>
                  {" "}
                  ${separateNumber(infoPdf?.lead?.residual_value)}
                </Text>
              </View>
            </View>
          </View>
          {infoPdf?.profile ? <View style={styles.quoteDetailsSection}>
            <View style={styles.quoteDetailsTitle}>
              <Image
                src={`${base_path}/img/Icon/person_black.png`}
                style={styles.quoteDetailsIcon}
              />
              <Text style={styles.quoteDetailsText}>Customer Details</Text>
            </View>
            <View style={styles.quoteSection}>
              <View style={styles.field}>
                <Text style={styles.fieldName}>First Name :</Text>
                <Text style={styles.fieldValue}>{firstName}</Text>
              </View>
              <View style={styles.field}>
                <Text style={styles.fieldName}>Last Name :</Text>
                <Text style={styles.fieldValue}>{lastName}</Text>
              </View>
              <View style={styles.field}>
                <Text style={styles.fieldName}>Email :</Text>
                <Text style={styles.fieldValue}>
                  {infoPdf?.profile?.user?.email}
                </Text>
              </View>
              <View style={styles.field}>
                <Text style={styles.fieldName}>Phone Number :</Text>
                <Text style={styles.fieldValue}>
                  {infoPdf?.profile?.user?.mobile}
                </Text>
              </View>
            </View>
            <View style={styles.quoteSection}>
              <View style={styles.field}>
                <Text style={styles.fieldName}>Questions/Comments :</Text>
                <Text style={styles.fieldValue}>
                  {infoPdf?.profile?.user?.comments}
                </Text>
              </View>
            </View>
            <View style={styles.quoteSection}>
              <View style={styles.field}>
                <Text style={styles.fieldName}>Enquiry Details :</Text>
                <Text style={styles.fieldValue}>
                  {infoPdf?.profile?.comments}
                </Text>
              </View>
            </View>
          </View> : null}
        </View>
      </Page>
    </Document>
  );
};

export default QuotePdf;
