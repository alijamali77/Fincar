import NextImage from "../NextImage";
import styles from "./PurchaseForm.module.css";

function TrustedBy() {
  return (
    <div className="">
      <h6 className="text-center text-brandBlue text-16px font-medium font-roboto mb-4 ">
        Trusted by:
      </h6>
      <div className=" w-full flex flex-wrap items-center justify-center">
        <div className=" flex  w-full flex-row flex-wrap justify-center items-center gap-y-20px gap-x-20px sm:px-10px  ">
          <div className={styles.divTrustedImages}>
            <NextImage
              className={styles.TrustedImages}
              src="/img/TrustedBy/suncorp-group-limited-logo-vector.svg"
              alt="suncorp-group-limited"
              width="100"
              height="30"
            />
          </div>
          <div
            className={`${styles.divTrustedImages}`}
            style={{ width: "120px" }}
          >
            <NextImage
              className={styles.TrustedImages}
              src="/img/TrustedBy/macquarie-ar21.svg"
              alt="macquarie-ar21"
              width="100"
              height="30"
            />
          </div>
          <div className={styles.divTrustedImages}>
            <NextImage
              className={styles.TrustedImages}
              src="/img/TrustedBy/metro_logo_screen_landscape_blue_rgb.png"
              alt="metro_logo_screen_landscape_blue_rgb"
              width="100"
              height="30"
            />
          </div>
          <div className={styles.divTrustedImages} style={{ width: "70px" }}>
            <NextImage
              className={`${styles.TrustedImages} `}
              src="/img/TrustedBy/plenti_standardversion_navy.jpg"
              alt="plenti_standardversion_navy"
              width="100"
              height="30"
            />
          </div>
          <div className={styles.divTrustedImages}>
            <NextImage
              className={styles.TrustedImages}
              src="/img/TrustedBy/Liberty.png"
              alt="Liberty"
              width="100"
              height="30"
            />
          </div>
          <div className={styles.divTrustedImages} style={{ width: "110px" }}>
            <NextImage
              className={styles.TrustedImages}
              src="/img/TrustedBy/Pepper Money Logo.svg"
              alt="Pepper Money"
              width="100"
              height="30"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default TrustedBy;
