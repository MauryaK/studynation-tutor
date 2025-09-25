import Image from "next/image";
import FooterLink from "./FooterLinks";
import { Phone, Mail } from 'lucide-react';
export default function Footer() {
    const data = [
        {
            "home_tutor_class_wise": {
                "title": "Home Tutor Class Wise",
                "list": [
                    { "name": "12th Class Home Tutor", "url": "/home-tutor-for-12th-class" },
                    { "name": "11th Class Home Tutor", "url": "/home-tutor-for-11th-class" },
                    { "name": "10th Class Home Tutor", "url": "/home-tutor-for-10th-class" },
                    { "name": "9th Class Home Tutor", "url": "/home-tutor-for-9th-class" },
                    { "name": "8th Class Home Tutor", "url": "/home-tutor-for-8th-class" },
                    { "name": "7th Class Home Tutor", "url": "/home-tutor-for-7th-class" },
                    { "name": "6th Class Home Tutor", "url": "/home-tutor-for-6th-class" },
                    { "name": "5th Class Home Tutor", "url": "/home-tutor-for-5th-class" },
                    { "name": "4th Class Home Tutor", "url": "/home-tutor-for-4th-class" },
                    { "name": "3rd Class Home Tutor", "url": "/home-tutor-for-3rd-class" },
                    { "name": "2nd Class Home Tutor", "url": "/home-tutor-for-2nd-class" },
                    { "name": "1st Class Home Tutor", "url": "/home-tutor-for-1st-class" },
                    { "name": "Nursery Class Home Tutor", "url": "/home-tutor-for-nursery-class" },
                    { "name": "Kg Class Home Tutor", "url": "/home-tutor-for-kg-class" },
                    { "name": "Ukg Class Home Tutor", "url": "/home-tutor-for-ukg-class" },
                    { "name": "Lkg Class Home Tutor", "url": "/home-tutor-for-lkg-class" },
                    { "name": "Pre Nursery Home Tutor", "url": "/home-tutor-for-prenursery-class" },
                    { "name": "Pre school Home Tutor", "url": "/home-tutor-for-preschool" },
                    { "name": "6th to 1st Class Home Tutor", "url": "/home-tutor-for-preschool" }
                ]
            },
            "language_classes": {
                "title": "Language Classes",
                "list": [
                    { "name": "French Classes", "url": "/french-home-tutor" },
                    { "name": "German Classes", "url": "/german-home-tutor" },
                    { "name": "Spanish Classes", "url": "/spanish-home-tutor" },
                    { "name": "English Classes", "url": "/english-home-tutor" },
                    { "name": "Sanskrit Classes", "url": "/sanskrit-home-tutor" },
                    { "name": "Hindi Classes", "url": "/hindi-home-tutor" },
                    { "name": "Chinese Classes", "url": "/mandarin-home-tutor" },
                    { "name": "Japanese Classes", "url": "/japanese-home-tutor" }
                ]
            },
            "home_tutor_subject_wise": {
                "title": "HOME TUTOR SUBJECT WISE",
                "list": [
                    { "name": "Math Home Tutor", "url": "/math-home-tutor" },
                    { "name": "Science Home Tutor", "url": "/science-home-tutor" },
                    { "name": "Physics Home Tutor", "url": "/physics-home-tutor" },
                    { "name": "Chemistry Home Tutor", "url": "/chemistry-home-tutor" },
                    { "name": "Biology Home Tutor", "url": "/biology-home-tutor" },
                    { "name": "Computer Home Tutor", "url": "/computer-home-tutor" },
                    { "name": "Accounts to Political Science Home Tutor", "url": "/computer-home-tutor" },
                    { "name": "Accounts Home Tutor", "url": "/accounts-home-tutor" },
                    { "name": "Business Studies Home Tutor", "url": "/business-studies-home-tutor" },
                    { "name": "Economics Home Tutor", "url": "/economics-home-tutor" },
                    { "name": "Social Science Home Tutor", "url": "/social-science-home-tutor" },
                    { "name": "History Home Tutor", "url": "/history-home-tutor" },
                    { "name": "Geography Home Tutor", "url": "/geography-home-tutor" },
                    { "name": "Sociology Home Tutor", "url": "/sociology-home-tutor" },
                    { "name": "Political Science Home Tutor", "url": "/political-science-home-tutor" },
                    { "name": "Psychology Home Tutor", "url": "/psychology-home-tutor" },
                    { "name": "Other subjects", "url": "/reg" }
                ]
            },
            "online_classes": {
                "title": "ONLINE CLASSES",
                "list": [
                    { "name": "Online accounts Class", "url": "/online-accounts-class" },
                    { "name": "Online Biology Class", "url": "/online-biology-class" },
                    { "name": "Online Botany Class", "url": "/online-botany-class" },
                    { "name": "Online Business Studies Class", "url": "/online-business-studies-class" },
                    { "name": "Online Chemistry Class", "url": "/online-chemistry-class" },
                    { "name": "Online Chinese Class", "url": "/online-chinese-class" },
                    { "name": "Online Computer Class", "url": "/online-computer-class" },
                    { "name": "Online English Class", "url": "/online-english-class" },
                    { "name": "Online English Grammar Class", "url": "/online-english-grammar-class" },
                    { "name": "Online English Spoken Class", "url": "/online-english-spoken-class" },
                    { "name": "Economics to Zoology Online Classes", "url": "/online-english-spoken-class" },
                    { "name": "Online Economics Class", "url": "/online-economics-class" },
                    { "name": "Online Finance Class", "url": "/online-finance-class" },
                    { "name": "Online French Class", "url": "/online-french-class" },
                    { "name": "Online Geography Class", "url": "/online-geography-class" },
                    { "name": "Online German Class", "url": "/online-german-class" },
                    { "name": "Online Hindi Class", "url": "/online-hindi-class" },
                    { "name": "Online History Class", "url": "/online-history-class" },
                    { "name": "Online Japanese Class", "url": "/online-japanese-class" },
                    { "name": "Online Law Class", "url": "/online-law-class" },
                    { "name": "Online Math Class", "url": "/online-math-class" },
                    { "name": "Online Physics Class", "url": "/online-physics-class" },
                    { "name": "Online Political Science Class", "url": "/online-political-science-class" },
                    { "name": "Online Psychology Class", "url": "/online-psychology-class" },
                    { "name": "Online Punjabi Class", "url": "/online-punjabi-class" },
                    { "name": "Online Sanskrit Class", "url": "/online-sanskrit-class" },
                    { "name": "Online Science Class", "url": "/online-science-class" },
                    { "name": "Online Social Science Class", "url": "/online-social-science-class" },
                    { "name": "Online Sociology Class", "url": "/online-sociology-class" },
                    { "name": "Online Spanish Class", "url": "/online-spanish-class" },
                    { "name": "Online Statistics Class", "url": "/online-statistics-class" },
                    { "name": "Online Tax Class", "url": "/online-tax-class" },
                    { "name": "Online Zoology Class", "url": "/online-zoology-class" }
                ]
            },
            "home_tutor_near_you": {
                "title": "Home Tutor Near You",
                "list": [
                    { "name": "Home Tutor in Paschim Vihar", "url": "/home-tutor-in-paschim-vihar" },
                    { "name": "Home Tutor in Punjabi Bagh", "url": "/home-tutor-in-punjabi-bagh" },
                    { "name": "Home Tutor in Moti Nagar", "url": "/home-tutor-in-moti-nagar" },
                    { "name": "Home Tutor in Kirti Nagar", "url": "/home-tutor-in-kirti-nagar" },
                    { "name": "Home Tutor in Pitampura", "url": "/home-tutor-in-pitampura" },
                    { "name": "Home Tutor in Rajouri Garden", "url": "/home-tutor-in-rajouri-garden" },
                    { "name": "Patel Nagar to Sudershan Park Home Tutors", "url": "/home-tutor-in-rajouri-garden" },
                    { "name": "Home Tutor in Patel Nagar", "url": "/home-tutor-in-patel-nagar" },
                    { "name": "Home Tutor in Karol Bagh", "url": "/home-tutor-in-karol-bagh" },
                    { "name": "Home Tutor in Rajinder Nagar", "url": "/home-tutor-in-rajinder-nagar" },
                    { "name": "Home Tutor in Ramesh Nagar", "url": "/home-tutor-in-ramesh-nagar" },
                    { "name": "Home Tutor in Tagore Garden", "url": "/home-tutor-in-tagore-garden" },
                    { "name": "Home Tutor in Rani Bagh", "url": "/home-tutor-in-rani-bagh" },
                    { "name": "Home Tutor in Rohini", "url": "/home-tutor-in-rohini" },
                    { "name": "Home Tutor in Vikas Puri", "url": "/home-tutor-in-vikaspuri" },
                    { "name": "Home Tutor in Meera Bagh", "url": "/home-tutor-in-meera-bagh" },
                    { "name": "Home Tutor in Gulabi Bagh", "url": "/home-tutor-in-gulabi-bagh" },
                    { "name": "Home Tutor in Adarsh Nagar", "url": "/home-tutor-in-adarsh-nagar" },
                    { "name": "Home Tutor in Ashok Vihar", "url": "/home-tutor-in-ashok-vihar" },
                    { "name": "Home Tutor in Bali Nagar", "url": "/home-tutor-in-bali-nagar" },
                    { "name": "Home Tutor in Chanakya Puri", "url": "/home-tutor-in-chanakyapuri" },
                    { "name": "Home Tutor in Chirag Delhi", "url": "/home-tutor-in-chirag-delhi" },
                    { "name": "Home Tutor in Civil Line", "url": "/home-tutor-in-civil-line" },
                    { "name": "Home Tutor in DLF Capital Green Karam Pura", "url": "/home-tutor-in-dlf-capital-green-karampura" },
                    { "name": "Home Tutor in Dwarka", "url": "/home-tutor-in-dwarka" },
                    { "name": "Home Tutor in Greater Kailash", "url": "/home-tutor-in-greater-kailash" },
                    { "name": "Home Tutor in Green Park", "url": "/home-tutor-in-green-park" },
                    { "name": "Home Tutor in Hari Nagar", "url": "/home-tutor-in-hari-nagar" },
                    { "name": "Home Tutor in Hauz Khas", "url": "/home-tutor-in-hauz-khas" },
                    { "name": "Home Tutor in Inder Puri", "url": "/home-tutor-in-inderpuri" },
                    { "name": "Home Tutor in Janak Puri", "url": "/home-tutor-in-janakpuri" },
                    { "name": "Home Tutor in Jwalaheri", "url": "/home-tutor-in-jwalaheri" },
                    { "name": "Home Tutor in Kamla Nagar", "url": "/home-tutor-in-kamla-nagar" },
                    { "name": "Home Tutor in Karampura", "url": "/home-tutor-in-karampura" },
                    { "name": "Home Tutor in Madipur", "url": "/home-tutor-in-madipur" },
                    { "name": "Home Tutor in Mansarovar Garden", "url": "/home-tutor-in-mansarovar-garden" },
                    { "name": "Home Tutor in Mayur Vihar", "url": "/home-tutor-in-mayur-vihar" },
                    { "name": "Home Tutor in Model Town", "url": "/home-tutor-in-model-town" },
                    { "name": "Home Tutor in Nangloi", "url": "/home-tutor-in-nangloi" },
                    { "name": "Home Tutor in Narayna Vihar", "url": "/home-tutor-in-narayna-vihar" },
                    { "name": "Home Tutor in R K Puram", "url": "/home-tutor-in-rk-puram" },
                    { "name": "Home Tutor in Saket", "url": "/home-tutor-in-saket" },
                    { "name": "Home Tutor in Saraswati Garden", "url": "/home-tutor-in-saraswati-garden" },
                    { "name": "Home Tutor in Shalimar Bagh", "url": "/home-tutor-in-shalimar-bagh" },
                    { "name": "Home Tutor in Shastri Nagar", "url": "/home-tutor-in-shastri-nagar" },
                    { "name": "Home Tutor in Shivaji Park", "url": "/home-tutor-in-shivaji-park" },
                    { "name": "Home Tutor in Subhash Nagar", "url": "/home-tutor-in-subhash-nagar" },
                    { "name": "Home Tutor in Sudershan Park", "url": "/home-tutor-in-sudershan-park" },
                    { "name": "Home Tutor in Tilak Nagar", "url": "/home-tutor-in-tilak-nagar" }
                ]
            },
            "special_category": {
                "title": "SPECIAL CATEGORY",
                "list": [
                    { "name": "Home Tutor", "url": "/reg" },
                    { "name": "Online Tutor", "url": "/online-classes" },
                    { "name": "Math to Hobby Classes", "url": "/online-classes" },
                    { "name": "Math Classes", "url": "/math-home-tutor" },
                    { "name": "Commerce Classes", "url": "/reg" },
                    { "name": "Science Classes", "url": "/science-home-tutor" },
                    { "name": "Humanity Classes", "url": "/reg" },
                    { "name": "IT Classes", "url": "/reg" },
                    { "name": "Tutoring job", "url": "/reg" },
                    { "name": "Kids zone", "url": "/reg" },
                    { "name": "Memory Classes", "url": "/reg" },
                    { "name": "Online Classes", "url": "/online-classes" },
                    { "name": "Language Classes", "url": "/language-home-tutor" },
                    { "name": "Hobby Class", "url": "/reg" },
                    { "name": "Home Tuition", "url": "/reg" },
                    { "name": "Male Home Tutor", "url": "/male-home-tutor-in-delhi" },
                    { "name": "Female Home Tutor", "url": "/female-home-tutor-in-delhi" }
                ]
            },
            "tutor_vacancy": {
                "title": "TUTOR VACANCY",
                "list": [{ "name": "Tutor Job", "url": "/home-tutor-job-in-delhi" }]
            },
            "international": {
                "title": "INTERNATIONAL",
                "list": [
                    {
                        "name": "United State of America",
                        "url": "/online-classes"
                    },
                    {
                        "name": "United Kingdom",
                        "url": "/online-classes"
                    },
                    {
                        "name": "Dubai",
                        "url": "/online-classes"
                    },
                    {
                        "name": "Canada",
                        "url": "/online-classes"
                    },
                    {
                        "name": "Singapore",
                        "url": "/online-classes"
                    },
                    {
                        "name": "Italy",
                        "url": "/online-classes"
                    },
                    {
                        "name": "France",
                        "url": "/online-classes"
                    },
                    {
                        "name": "Germany",
                        "url": "/online-classes"
                    },
                    {
                        "name": "Australia",
                        "url": "/online-classes"
                    }
                ]
            },
            "home_tutor_in_city": {
                "title": "HOME TUTOR IN CITY",
                "list": [
                    {
                        "name": "Home Tutor in West Delhi",
                        "url": "/home-tutor-in-west-delhi"
                    },
                    {
                        "name": "Home Tutor in North Delhi",
                        "url": "/home-tutor-in-north-delhi"
                    },
                    {
                        "name": "Home Tutor in South Delhi",
                        "url": "/home-tutor-in-south-delhi"
                    },
                    {
                        "name": "Home Tutor in East Delhi",
                        "url": "/home-tutor-in-east-delhi"
                    },
                    {
                        "name": "Home Tutor in Delhi",
                        "url": "/home-tutor-in-delhi"
                    },
                    {
                        "name": "Home Tutor in Noida",
                        "url": "/home-tutor-in-noida"
                    },
                    {
                        "name": "Home Tutor in Gurugram",
                        "url": "/home-tutor-in-gurugram"
                    },
                    {
                        "name": "Home Tutor in Faridabad",
                        "url": "/home-tutor-in-faridabad"
                    }
                ]
            },
        }
    ];
    return (
        <>

            <div className="pt-[50px] pb-[30px] bg-white ">
                <div className="container">
                    <div className="flex flex-wrap">
                        <div className="w-1/5">
                            <div className="flex gap-5 mb-4">
                                <div className="ion w-10">
                                    <Phone fill="#2b7fff" stroke="#2b7fff" className="block m-auto" size={18} />
                                </div>
                                <p className=" text-sm"><a className="block" href="tel:9643207331">9643207331</a>
                                    (For Parents and Students)</p>
                            </div>
                            <div className="flex gap-2  mb-4">
                                <div className="ion w-10">
                                    <Phone fill="#2b7fff" stroke="#2b7fff" className="block m-auto" size={18} />
                                </div>
                                <p className=" text-sm"><a className="block" href="tel:8447985861">8447985861</a>
                                    (For Parents and Students)</p>
                            </div>
                            <div className="flex gap-2  mb-4">
                                <div className="ion w-10">
                                    <Mail  stroke="#2b7fff" className="block m-auto" size={18} />
                                </div>
                                <p className=" text-sm"><a className="block" href="mailto:contact@studynation.in">contact@studynation.in</a></p>
                            </div>
                        </div>
                        <div className="w-1/5">
                            <div className="p-2">
                                <FooterLink homeTutorClassWise={data[0].home_tutor_class_wise} />
                                <FooterLink homeTutorClassWise={data[0].language_classes} />
                            </div>
                        </div>
                        <div className="w-1/5">
                            <div className="p-2">
                                <FooterLink homeTutorClassWise={data[0].home_tutor_subject_wise} />
                                <FooterLink homeTutorClassWise={data[0].online_classes} />
                            </div>
                        </div>
                        <div className="w-1/5">
                            <div className="p-2">
                                <FooterLink homeTutorClassWise={data[0].home_tutor_near_you} />
                                <FooterLink homeTutorClassWise={data[0].special_category} />
                                <FooterLink homeTutorClassWise={data[0].tutor_vacancy} />
                            </div>
                        </div>
                        <div className="w-1/5">
                            <div className="p-2">
                                <FooterLink homeTutorClassWise={data[0].international} />
                                <FooterLink homeTutorClassWise={data[0].home_tutor_in_city} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="container-fluid copy_right_area py-2">
                <div className="container relative">
                    <nav className="flex flex-wrap">
                        <a className="text-sm text-[#333] px-3 py-2 hover:text-blue-700" target="_blank" href="/pages/terms_of_use">Terms &amp; Condition</a>
                        <a className="text-sm text-[#333] px-3 py-2 hover:text-blue-700" target="_blank" href="/pages/privacy_policy">Privacy &amp; Policy</a>
                        <a className="text-sm text-[#333] px-3 py-2 hover:text-blue-700" href="/pages/career">Career</a>
                        <a className="text-sm text-[#333] px-3 py-2 hover:text-blue-700" href="/pages/contact">Contact Us</a>
                        <a className="text-sm text-[#333] px-3 py-2 hover:text-blue-700" href="/pages/feedback">Feedback</a>
                    </nav>
                    <div className="copy_right absolute right-[15px] top-0">
                        <p className="text-sm text-[#333] px-3 py-2">© Studynation 2024</p>
                    </div>
                </div>
            </div>
        </>
    )
}