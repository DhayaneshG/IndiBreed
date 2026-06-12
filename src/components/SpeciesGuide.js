import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import './SpeciesGuide.css';

const SpeciesGuide = () => {
    const navigate = useNavigate();
    const { "*": breedNameFromUrl } = useParams();
    const [searchTerm, setSearchTerm] = useState('');
    const [showPopup, setShowPopup] = useState(false);
    const [popupMessage, setPopupMessage] = useState('');
    
    // React Router v6 hook to get query parameters
    const [searchParams] = useSearchParams();

    // The logic to check for the popup query parameter
    useEffect(() => {
        const breedParam = searchParams.get('breed');
        if (breedParam) {
            setPopupMessage(`The predicted breed is "${decodeURIComponent(breedParam)}". This breed is not currently in our database, but here is a list of other available breeds.`);
            setShowPopup(true);
        }
    }, [searchParams]);

    const speciesData = [
        {
            "Breed": "Gir",
            "Life Span": "20-25",
            "Weight": "544.0 - M 310.0 - F",
            "Milk yield(per lactation kg)": "2110.0-avg 800.0-min 3300.0-max",
            "Colours": "mostly dark red, some are speckled red",
            "Origin/Location": "Gujarat(Rajkot,Junagadh,Bhavnagar, Amreli)",
            "Spl features": "hardy animal and can survive in difficult environment, good milk producers.world-renowned breed known for its tolerance to stress conditions. Having faced scarcity for a numbers of years, it has the capacity for yielding more milk with less feeding and is resistant to various tropical diseases. It has been imported by Brazil, USA, Venezuela and Mexico, and bred there successfully.",
            "Horn charac.": "Horns are peculiarly curved. Starting at the base of the crown they take a sideways downward and backward curve and again incline a little upward and forward taking a spiral inward sweep, ending in a fine taper- thus giving a half moon appearance.",
            "Local/common name": "Bhodali, Desan, Gujarati, kathiawari,surati,sorthi",
            "Height": "159.84-M 130.79-F",
            "Major utility": "Food - Milk",
            "Milk fat": "4.6-avg 3.9-min 5.1-max",
            "Parturition interval (months)": "13.4-avg",
            "imagePath": "/Breed Photos/Gir.jpg"
        },
        {
            "Breed": "UMBLACHERRY",
            "Life Span": "15-20",
            "Weight": "297.0 - M 219.0 -F",
            "Milk yield(per lactation kg)": "494",
            "Colours": "Red at birth which changes to grey at three to four months of age. Bulls - dark grey with black extremities. Bullocks - grey in colour with light dark extremities. Cows -grey in colour & light dark grey is present in face, neck and hip region.",
            "Origin/Location": "Umbalachery a small village in Thalaignayar union in Nagapattinam district.",
            "Spl features": "draught animals developed for work in marshy paddy fields.",
            "Horn charac.": "Horns are curving outward and inward and sometimes spreading laterally. Thick in bulls and thin in cows. Horns are very small in size.",
            "Local/common name": "Jathimadu, Mottaimadhu, Molaimadhu, Southern, Tanjore, Therkuthimadhu",
            "Height": "M-117.0 F - 105.0",
            "Major utility": "Work - Draught",
            "Milk fat": "4.94",
            "Parturition interval (months)": "14.6",
            "imagePath": "/Breed Photos/Umblachery.jpg"
        },
        {
            "Breed": "Murrah (Buffalo)",
            "Life Span": "18-20",
            "Weight": "567.0-M 516.0-F",
            "Milk yield(per lactation kg)": "1752.0 - Average 1003.0- Minimum 2057.0- Maximum",
            "Colours": "Jet Black",
            "Origin/Location": "Delhi, Haryana",
            "Spl features": "This breed has spread to almost all parts of the world and is being bred either in pure form or is being used for grading up local buffaloes. It has been exported to many developing countries and is bred there.Males are used both for breeding as well as draught purpose. This breed has even formed an important place in the livestock industry of many developing countries like Bulgaria, Philipines, Malaysia, Vietnam, Brazil and Sri Lanka.",
            "Horn charac.": "Tightly curved in a spirl form. Short in size.Tightly curled horns.",
            "Local/common name": "Delhi,Kundi,Kali.",
            "Height": "142.0- M 133.0- F",
            "Major utility": "Food - Milk and Meat; Work - Draught",
            "Milk fat": "7.3- Average 6.9- Minimum 8.3- Maximum",
            "Parturition interval (months)": "14.9-Average 14.1-Minimum 19.9-Maximum",
            "imagePath": "/Breed Photos/Murrah.jpg"
        },
        {
            "Breed": "Toda( buffalo)",
            "Life Span": "18-20",
            "Weight": "380.0-M 380.0-F",
            "Milk yield(per lactation kg)": "500.0- Average",
            "Colours": "Calf is generally fawn at birth. In growing calves, at about 2 months, the fawn colour changes to ash grey. In adult buffaloes the predominant coat colours are fawn and ash-grey.",
            "Origin/Location": "Tamilnadu (Nilgiri)",
            "Spl features": "Thrives well in the high rainfall and high humid area.",
            "Horn charac.": "Horns long (62cm) and are variable in shape. They are usually set wide apart, outward, slightly downward and upward with the points being recurved inward, forming characteristically a cresent shape or semicircle. Horns are thick at the base.",
            "Local/common name": "Nilgiri buffalo",
            "Height": "122.0 - Female",
            "Major utility": "Work - Draught; Socio-cultural - Religious ceremonies",
            "Milk fat": "8.22- Average ",
            "Parturition interval (months)": "15.7-Avg 14.0-Minimum 18.0-Maximum",
            "imagePath": "/Breed Photos/Toda.jpg"
        },
        {
            "Breed": "Kangayam",
            "Life Span": "15-20",
            "Weight": "540.0-M 380.0-F",
            "Milk yield(per lactation kg)": "540",
            "Colours": "Coat is red at birth, but changes to grey at about 6 month of age. Bulls are grey with dark colour in hump, fore and hind quarters, face and legs.Cows are grey or white and grey. The face of majority of cows is dark grey.",
            "Origin/Location": "Tamilnadu (Namakkal, Karur,Dindigul Erode, Coimbatore)",
            "Spl features": "This breed resembles Umblachery breed.Long horns nearly completing a circle, long hump and strong body.Bullocks have a good capacity for work and are used for all agricultural operations. Used for sugarcane load hauling, though other draught breeds are available in the area.",
            "Horn charac.": "Horn are long and strong, take backward, outward and upward sweep and then curving inward with tips tending to meet each other to form crescent shape.",
            "Local/common name": "Kanganad, Kongu",
            "Height": "139.5-M 124.6-F",
            "Major utility": "Work - Draught and Transport",
            "Milk fat": "3.9-avg 1.6-min 7.7-max",
            "Parturition interval (months)": "15.62-avg 12.0-min 54.0-max",
            "imagePath": "/Breed Photos/Kangayam.jpg"
        },
        {
            "Breed": "SAHIWAL",
            "Life Span": "20-25",
            "Weight": "540.0 -M 327.0-F",
            "Milk yield(per lactation kg)": "2325.0 AVG 1600.0-MIN 2750.0-MAX",
            "Colours": "Brownish red colour, shades may vary from a mahogany red brown to more greyish red. Extremities in bulls are darker than rest of body colour.Occasionally there are white patches.",
            "Origin/Location": "Punjab Amritsar Ferozpur State: Rajasthan Ganganagar",
            "Spl features": "utilised widely in many warm humid countries of the world for improvement of local stock or for initial crossbreeding of indigenous stock before undertaking upgrading with European breeds.",
            "Horn charac.": "Horns are stumpy and short to medium running Outwards, upwards and then inwards.",
            "Local/common name": "Lambi Bar, Lola, Montgomery, Multani and Teli.",
            "Height": "170.0-M 124.0-F",
            "Major utility": "Food - Milk, One of the best dairy breed of zebu cattle. It is being utilized for improvement of local stock.",
            "Milk fat": "4.9 -AVG 4.8 -MIN 5.1-MAX",
            "Parturition interval (months)": "15.6-AV 13.0-MIN 18.0-MAX",
            "imagePath": "/Breed Photos/Sahiwal.jpg"
        },
        {
            "Breed": "Hariana",
            "Life Span": "15-20",
            "Weight": "499.0-M 325.0-F",
            "Milk yield(per lactation kg)": "997.0-avg 693.0-min 1745.0-max",
            "Colours": "white or light grey in colour. In bulls colour in between fore and hind quarters is relatively dark or dark grey.",
            "Origin/Location": "Haryana",
            "Spl features": "Prominent dual purpose breed of north India - widely spread in Indo Gangetic plains. It is primarily reared for bullock production . Cows are also fairly good milkers.long and narow face, well marked bony prominence at the centre of poll and small horns.",
            "Horn charac.": "Horns are small in size.",
            "Local/common name": "Hansi",
            "Height": "138.43-M 136.1-F",
            "Major utility": "Food - milk Work - Draught and Transport",
            "Milk fat": "4.5-avg 4.3-min 5.3-max",
            "Parturition interval (months)": "15.88-avg 13.0-min 18.0-max",
            "imagePath": "/Breed Photos/Hariana.jpg"
        },
        {
            "Breed": "Mithun(ox)",
            "Life Span": "18-20",
            "Weight": "400-600 M",
            "Milk yield(per lactation kg)": "0",
            "Colours": "Black brown with underparts light in colour. Some Pie Bald or white animals are also found.",
            "Origin/Location": "Asssam Myanmar border",
            "Spl features": "Unique bovine that dwells in wet forests of North Eastern regions of India.Typical white and pale yellow stockings. Extraordinary development of dorsal ridge.",
            "Horn charac.": "Curved outward, upward and backward near the tip. Thick at the base. Curves are more pronounced in females than males",
            "Local/common name": "Gayal",
            "Height": "135.0-M 117.0-F",
            "Major utility": "Food-meat; Work-traction",
            "Milk fat": "6.78-avg 3.9-min 9.65-max",
            "Parturition interval (months)": "12-16",
            "imagePath": "/Breed Photos/mithun.jpg"
        },
        {
            "Breed": "Gojri(buffalo)",
            "Life Span": "15-18",
            "Weight": "536.0-M 476.0-F",
            "Milk yield(per lactation kg)": "1000.0-avg 800.0-min 1200.0-max",
            "Colours": "Brown or Black",
            "Origin/Location": "Local. Derived from the name of the pastoralist community Gujjar rearing these buffaloes",
            "Spl features": "Adapted to foot hills and can travel long distances and can climb easily on hills while grazing",
            "Horn charac.": "Curved. Moves backwards and then upwards towards front to complete a big loop. Size: Male- 35.75, Female- 44.61 cm.Horns are heavy and medium sized; mostly curved to form a big loop",
            "Local/common name": "desi",
            "Height": "136.6-M 128.7-F",
            "Major utility": "Milk and Draught",
            "Milk fat": "7-8%",
            "Parturition interval (months)": "170.6-avg 15.0-min 24.0-max",
            "imagePath": "/Breed Photos/gojri.jpg"
        },
        {
            "Breed": "Khillari",
            "Life Span": "15-20",
            "Weight": "271.0-M 219.0-F",
            "Milk yield(per lactation kg)": "451.48-Average 240.0-Minimum 515.0-Maximum",
            "Colours": "Khillaris of Deccan plateau - the Mhaswad and the Atapadi Mahal type are greyis-white. Males are dark over the fore & hind quarters with peculiar grey and white mottled marking on face.The Tapti Khillariis are white with carroty nose and carroty hooves.",
            "Origin/Location": "Karnataka(Bagalkote Gulbarga Dharwad Bijapur Belgaum) Maharashtra Osmanabad Kolhapur Solapur Sangli Satara Pune",
            "Spl features": "A distinct groove in the centre of forehead from the nasal bridge to the centre of the poll. Sharp and prominnent nasal bridge.",
            "Horn charac.": "Long and pointed and follow the backward curve of the forehead. They are placed close together at the root with thick base, grow backward for half of the length and then turn upwards in a smooth bow shape peculiar to this breed ending in pointing tips.Bow shape, long horns.",
            "Local/common name": "Mandeshi, Shikari, Thillar",
            "Height": "136.72-M 126.57-F",
            "Major utility": "Work - Draught",
            "Milk fat": "4.22-avg",
            "Parturition interval (months)": "16.6-Avg 15.0-Min 21.0-Max",
            "imagePath": "/Breed Photos/Khillari.jpg"
        },
        {
            "Breed": "Nagpuri(buffalo)",
            "Life Span": "18-20",
            "Weight": "396.0-M 349.0-F",
            "Milk yield(per lactation kg)": "1039.0-avg 760.0-min 1500.0-max",
            "Colours": "Black coloured animals with white patches on face, legs and tail tips. Puranthadi strain is slightly brownish.",
            "Origin/Location": "Maharashtra",
            "Spl features": "used for heavy draught purpose. Farmers prefer this breed due to its low maintance cost, efficiency of feed conversion, moderate production and better adapation to local climatic conditions.Adapted to hot climate. Shape and size of horns is such that they help the animals to protect them from wild animals while moving through forest.Flat, curved and long horns on side of neck.",
            "Horn charac.": "Horns are flat, curved and carried back on side of the neck nearly to shoulders like a pair of swords, horn tips pointed, upward in orientation mostly. Horns are heavier in males than in the females. Horns are long (50-65 cm.)",
            "Local/common name": "Berari, Gaorani, Puranthadi, Varhadi, Ellichpuri, Gaolavi, Arvi, Gaolaogan, Gangauri, Shahi, Chanda",
            "Height": "124.0-M 123.0-F",
            "Major utility": "Food - Milk; Work - Draught",
            "Milk fat": "8.25-avg 7.0-min 8.8-max",
            "Parturition interval (months)": "14.0-avg 11.0-min 24.0-max",
            "imagePath": "/Breed Photos/Nagpuri.jpg"
        },
        {
            "Breed": "Nimari",
            "Life Span": "15-20",
            "Weight": "19.9 - M 18.7-F",
            "Milk yield(per lactation kg)": "766.9 - avg 600.0-min 954.0-max",
            "Colours": "Brownish red (Copper colour) and white giving spotted appearance (Chitkabri)",
            "Origin/Location": "State: Madhya Pradesh Badwani Khargaon / West Nimar",
            "Spl features": "Massive body structure, typical red colour with large splashes of white and bulging forehead",
            "Horn charac.": "Horns usually emerge in a backward direction from the outer angles of the poll, some what in the same manner as in Gir cattle, turning upward, outward and finally inward.",
            "Local/common name": "Khargaon, Khargoni",
            "Height": "131.66 -M 113.91-F",
            "Major utility": "Work - Draught & Used for all agricultural operations as well as for transportation",
            "Milk fat": "4.9 - avg",
            "Parturition interval (months)": "17.07 - avg 15.0 - min 19.0- max",
            "imagePath": "/Breed Photos/Nimari.jpg"
        },
        {
            "Breed": "Bargur (cattle)",
            "Life Span": "15-18",
            "Weight": "340.0-M 295.0-F",
            "Milk yield(per lactation kg)": "350.0-avg 250.0-min 1300.0-max",
            "Colours": "Brown with white markings",
            "Origin/Location": "Tamil Nadu(Erode)",
            "Spl features": "very sensitive and fiery in disposition and are difficult to train.They are light in built and are developed mainly for carrying out agricultural operations in the uneaven and hilly terrain. Unsurpassed in speed and endurance in trotting.",
            "Horn charac.": "Horns are closer at root and are inclined backward, outward and upward with a forward curve; sharp at the tip. Medium in size and light brown in colour.",
            "Local/common name": "Barguru,Baraguru",
            "Height": "126.0-M 122.0-F",
            "Major utility": "Work - Draught",
            "Milk fat": "4.5-5",
            "Parturition interval (months)": "17.0-avg",
            "imagePath": "/Breed Photos/Bargur.png"
        },
        {
            "Breed": "vechur",
            "Life Span": "15-20",
            "Weight": "178.0-M 132.0-F",
            "Milk yield(per lactation kg)": "561-avg",
            "Colours": "light red, black or fawn and white.",
            "Origin/Location": ".Vaikam in Kottayam district of South Kerala.",
            "Spl features": "Extremely small sized animal with compact body.",
            "Horn charac.": "Horns are small, thin curving forward and downward. In some cases they are extermely small and are hardly visible",
            "Local/common name": null,
            "Height": "99.0-M 89.0-F",
            "Major utility": "Food - Milk; Dung - Manure",
            "Milk fat": "4.7-Min 5.8-Max",
            "Parturition interval (months)": "14.01-avg 12.0-min 17.0 -max",
            "imagePath": "/Breed Photos/Vechur.jpg"
        },
        {
            "Breed": "Hallikar",
            "Life Span": "15-20",
            "Weight": "340.0-M 227.0-F",
            "Milk yield(per lactation kg)": "542.0-avg 227.0-min 1134.0-max",
            "Colours": "White to light grey with darker shadings on shoulder and hind quarters, especially in young breeding bulls.",
            "Origin/Location": "(Mysore) Karnataka",
            "Spl features": "Best draught breed of Southern India. White markings or irregular patches round the eyes and cheeks, and neck or shoulder region are the distinctive features of this breed",
            "Horn charac.": "Emerge near to each other from top of poll and are carried upward and backward, each in a staright line for nearly half their length and then with gentle and gracefull sweep bend forward and slightly inward ending up with pointed tips.",
            "Local/common name": "Mysore",
            "Height": "134.55-M 124.75-F",
            "Major utility": "Work - Draught",
            "Milk fat": "5.7-avg",
            "Parturition interval (months)": "19.7-avg 12.0-min 36.0-max",
            "imagePath": "/Breed Photos/Hallikar.jpg"
        },
        {
            "Breed": "Ongole",
            "Life Span": "18-22",
            "Weight": "434.0-M 382.-F",
            "Milk yield(per lactation kg)": "798.0 Kg",
            "Colours": "Ongole have a glossy white coat called padakateeru by the breeders. Males have dark grey markings on head, neck and hump, black points on knees and pasterns, black muzzle and black eye-lashes.",
            "Origin/Location": "Andhra Pradesh Kurnool Nellore Ongole / Prakasam Guntur East Godavari",
            "Spl features": "The Nellore or Ongole breed hardiness, disease resistance and its capacity to thrive on scanty and dry fodder have been quite successfully exploited for improvement and upgrading their local stock by many countries",
            "Horn charac.": "Horns are short and stumpy, growing outward and backward from the outer angles of the poll, thick at the base and firm without cracks. In cows, horns are thinner than in bulls. Horns in cows generally extend outward, upward and inward.",
            "Local/common name": "Nellore",
            "Height": "147.47 -M 143.94-F",
            "Major utility": "Work - Draught; Food - Milk",
            "Milk fat": "3.79-avg",
            "Parturition interval (months)": "13.12 -avg",
            "imagePath": "/Breed Photos/Ongole.jpg"
        },
        {
            "Breed": "Tharparkar",
            "Life Span": "20-25",
            "Weight": "475.0-M 295.0-F",
            "Milk yield(per lactation kg)": "1749.0-avg 913.0-min 2147.0-max",
            "Colours": "white or light grey. Face and extremities are of a darker shade than the body. In bulls neck, hump, and fore and hind quarters are also dark.",
            "Origin/Location": "Thar desert.",
            "Spl features": "Well adapted to harsh agro-climatic conditions of the Thar desert. Convex forehead.",
            "Horn charac.": "Horns are set well apart curving gradually upward and outward in the same line as that of the poll, with blunt points inclined inward, moderatly thick at the base i.e.12.5 - 17.5 cm in circumference just above the skin. In males, horns are thicker, short",
            "Local/common name": "White Sindhi, Grey Sindhi, Thari",
            "Height": "133.0-M 130.0-F",
            "Major utility": "Food - Milk; Work - Draught",
            "Milk fat": "4.88-avg 4.72-min 4.9-max",
            "Parturition interval (months)": "14.18-avg 13.42-min 18.82-max",
            "imagePath": "/Breed Photos/Tharparkar.jpg"
        },
        {
            "Breed": "Banni(buffalo)",
            "Life Span": "18-22",
            "Weight": "500-600 -M 400-475-F",
            "Milk yield(per lactation kg)": "2857.2-Average 1095.0--Minimum 6054.0-Maximum",
            "Colours": "Mainly Black, sometimes Copper",
            "Origin/Location": "Gujarat(Kachchh district)",
            "Spl features": "Adapted to local climatic conditions and traditional extensive system of night grazing",
            "Horn charac.": "Curved. Medium to large, heavy with 24 to 30 cm diameter in adult animals.Horns are vertical and upward in direction with inverted double/ single coiling",
            "Local/common name": "Kutchi and Kundi",
            "Height": "138.0-M 137.0-F",
            "Major utility": "Food - Milk",
            "Milk fat": "6.65-Average 4.0-Minimum 12.1-Maximum",
            "Parturition interval (months)": "12.24-Average",
            "imagePath": "/Breed Photos/Banni.jpg"
        }
    ];

    const handleBreedClick = (breedName) => {
        const urlFriendlyName = breedName.replace(/\s/g, '-').toLowerCase();
        navigate(`/species-guide/${urlFriendlyName}`);
    };

    const handleGoBackToList = () => navigate('/species-guide');
    const handleGoBackToHome = () => navigate('/');
    const handleAddBreed = () => {
        if (breedNameFromUrl) {
            const selected = speciesData.find(
                species => species.Breed.toLowerCase().replace(/\s/g, '-') === breedNameFromUrl
            );
            if (selected) {
                navigate('/bpa', { state: { prefilledBreed: selected.Breed } });
            }
        }
    };

    const filteredSpecies = speciesData.filter(species => {
        const breedName = species.Breed || '';
        const localNames = species['Local/common name'] || '';
        return (
            breedName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            localNames.toLowerCase().includes(searchTerm.toLowerCase())
        );
    });

    const selectedBreed = speciesData.find(
        species => species.Breed.toLowerCase().replace(/\s/g, '-') === breedNameFromUrl
    );

    return (
        <div className="species-guide-page">
            <div className="main-content">
                {selectedBreed ? (
                    <div className="species-guide detailed-view">
                        <button onClick={handleGoBackToList} className="go-back-button">&larr; Back to list</button>
                        <div className="species-card detailed-card">
                            {selectedBreed.imagePath && <img src={selectedBreed.imagePath} alt={selectedBreed.Breed} className="breed-image" />}
                            <h2>{selectedBreed.Breed}</h2>
                            {Object.entries(selectedBreed).map(([key, value]) => {
                                if (key !== 'Breed' && key !== 'imagePath' && value) {
                                    return (
                                        <p key={key}>
                                            <strong>{key}:</strong> {value}
                                        </p>
                                    );
                                }
                                return null;
                            })}
                            <button className="add-button" onClick={handleAddBreed}>
                                Add to Animal Registration
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="species-guide-list">
                        <button onClick={handleGoBackToHome} className="go-home-button">&times;</button>
                        <div className="search-container">
                            <input
                                type="text"
                                placeholder="Search for a breed..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        {filteredSpecies.length > 0 ? (
                            <div className="species-list">
                                {filteredSpecies.map(species => (
                                    <div key={species.Breed} className="species-card" onClick={() => handleBreedClick(species.Breed)}>
                                        <h2>{species.Breed}</h2>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="no-results">No species found matching your search.</div>
                        )}
                    </div>
                )}
            </div>
            {/* The new pop-up element */}
            {showPopup && (
                <div className="popup-overlay">
                    <div className="popup-content">
                        <span className="close-btn" onClick={() => setShowPopup(false)}>&times;</span>
                        <p>{popupMessage}</p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SpeciesGuide;