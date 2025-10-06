function extractTerm(url) {
  if (url) {
    // Split the url by '/'
    const parts = url.split("/");
    //Get the last part of the URL
    const lastPart = parts[parts.length - 1];
    //Remove the extentions
    const term = lastPart.replace(/(\.jpg|\.jpeg|\.png|\.svg)$/, "");
    return term;
  }
}

export default extractTerm;
