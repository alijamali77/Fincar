export const handlePay = (optionPay, pay) => {
    if (pay) {
      let value;
      switch (optionPay) {
        case "Per month":
          value = (pay * 26) / 12;
          break;
        case "Per week":
          value = (pay * 26) / 52;
          break;
        case "Per year":
          value = pay * 26;
          break;
        default:
          value = pay;
          break;
      }

      if (value != Math.floor(value)) {
        let parts = Number(value).toFixed(2).toString().split(".");
        parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
        return parts.join(".");
      } else {
        return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
      }
    }
  };

  export const handleSave = (optionSave = null, save,term_of_lease = 5) => {
    if (save) {
      let value;
      switch (optionSave) {
        case `Over ${term_of_lease} years of lease` || "Over 5 years of lease":
          value = term_of_lease ? save * term_of_lease : save * 5;
          break;
        default:
          value = save;
          break;
      }

      if (value != Math.floor(value)) {
        let parts = Number(value).toFixed(2).toString().split(".");
        parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
        return parts.join(".");
      } else {
        return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
      }
    }
  };

