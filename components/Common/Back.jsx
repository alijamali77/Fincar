import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useRouter } from "next/router";
import Text3 from "./Typography/Text3";
import { paramsToQueryObject } from "@/src/utils/convertQueryParam";

function Back({big, className}) {
    const router = useRouter();

    const handleBackClick = () => {
        const currentURL = router.asPath;
        const queryParams = new URLSearchParams(currentURL.split('?')[1] || '');
        const listingRef = queryParams.get('listing_ref');

        // If there's a listing_ref parameter, handle smart back navigation
        if (listingRef) {
            // Extract query parameters excluding listing_ref
            const queryObject = paramsToQueryObject(queryParams.toString());
            delete queryObject.listing_ref; // Remove listing_ref from the query object

            // Store the listing state in sessionStorage for the target page to restore
            const storageKey = `listingState_${listingRef}`;
            sessionStorage.setItem(storageKey, JSON.stringify(queryObject));

            // Determine the target URL based on listing_ref value
            let targetURL = '';
            switch (listingRef) {
                case 'all_contacts':
                    targetURL = '/crm/contacts';
                    break;
                case 'my_contacts':
                    targetURL = '/crm/contacts/my-contacts';
                    break;
                case 'all_clients':
                    targetURL = '/crm/clients';
                    break;
                case 'my_clients':
                    targetURL = '/crm/clients/my-clients';
                    break;
                default:
                    // If listing_ref value is not recognized, fall back to default behavior
                    router.back();
                    return;
            }

            // Navigate to the target URL (without query parameters)
            router.push(targetURL);
        } else {
            // No listing_ref parameter, use default back behavior
            router.back();
        }
    };

    return (
        <div className={`${className} flex justify-start`}>
            <button onClick={handleBackClick} className="flex items-center">
                <FontAwesomeIcon icon={faArrowLeft} className={`mr-4 text-brandBlack-500 font-thin ${big ? "text-32px" : ""}`} />{" "}
                <Text3 className="text-brandBlack-500 inline-block">Back</Text3>
            </button>
        </div>
    );
}

export default Back;
