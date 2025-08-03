import React, { useState } from 'react'
import PageBg from '../components/PageBg'
import badge from '../assets/badge.png'
import bg from '../assets/bg.png'
import header from '../assets/header.png'
import BottomBg from '../components/BottomBg';
import { useNavigate } from 'react-router-dom';

const Form = () => {
    const nav = useNavigate()
    const countries = [
        "India",
        "United States",
        "United Kingdom",
        "Canada",
        "Australia",
        "Germany",
        "France",
        "United Arab Emirates",
        "Singapore",
        "Japan"
    ]
    const companies = [
        "Google",
        "Microsoft",
        "Apple",
        "Amazon",
        "Tesla",
        "Netflix",
        "Adobe",
        "IBM"
    ]

    const options = [
        "Global Leaders Forum !NEW (3 Days)",
        "GITEX Main Stage",
        "Artificial Intelligence & Robotics (15)",
        "Future Health !NEW (2 Days)",
        "Cybersecurity (4 Days)",
        "AI Everything (4 Days)",
        "Future Health !NEW (2 Days)",
    ];

    const toggleOption = (option) => {
        setSelected((prev) =>
            prev.includes(option)
                ? prev.filter((item) => item !== option)
                : [...prev, option]
        );
    };
    const [selected, setSelected] = useState([]);
    const [products, setProducts] = useState(false)
    const [phoneNumber, setPhoneNumber] = useState('');
    const [currentStep, setCurrentStep] = useState(1);
    const [isComplete, setIsComplete] = useState(false);
    const [isProduct, setIsProduct] = useState(false)
    const [promoCode, setPromoCode] = useState(false)
    const totalSteps = 4;

    const handlePhoneChange = (e) => {
        const value = e.target.value.replace(/[^0-9]/g, '');
        setPhoneNumber(value);
    };

    const handleProductCheck = () => {
        setProducts(true)
        setIsProduct(false)
    }

    return (
        <div className='overflow-x-hidden font-poppins'>
            <PageBg />
            <div className='relative bg-cover bg-center z-0 min-h-screen flex items-center justify-center p-5'
                style={{ backgroundImage: `url(${bg})` }}>
                <button className=" text-black font-bold px-8 py-2 rounded-sm absolute top-[-100px] overflow-hidden">
                    <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,#41d600_0,#41d600_20%,#3cc000_20%,#3cc000_40%)]" />
                    <span className="relative z-10">LOGIN</span>
                </button>
                {/* ===== progress bar ========== */}
                <div className="absolute top-[-30px] flex items-center justify-center gap-4 mt-10">
                    {[1, 2, 3, 4].map((step, index) => (
                        <React.Fragment key={index}>
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold
        ${currentStep > step ? 'bg-[#299D3F] text-white' : ''}
        ${currentStep === step ? 'border-2 border-[#299D3F] text-[#299D3F]' : ''}
        ${currentStep < step ? 'border-2 border-gray-300 text-gray-500' : ''}`}>
                                {currentStep > step ? '✓' : step}
                            </div>

                            {step !== 4 && (
                                <div className={`w-10 h-1 rounded-full 
        ${currentStep > step ? 'bg-[#299D3F]' : 'bg-gray-200'}`}
                                ></div>
                            )}
                        </React.Fragment>
                    ))}
                </div>

                {isComplete ? (
                    // ============ congragulations ==============================
                    <div className="min-h-screen  flex items-center justify-center p-4">
                        <div className="bg-white z-10 shadow-md rounded-xl p-8 max-w-[800px] py-20 text-center border-t-4 border-green-600">
                            <h1 className="text-4xl font-bold text-gray-900 mb-4">THANK YOU!</h1>
                            <p className="text-xl text-gray-700 mb-2">
                                Your Registration Has Been Submitted Successfully
                            </p>
                            <p className="text-gray-600 mb-6">
                                A Confirmation Email With Your Event Details Will Be Sent To You Shortly. Please Check Your Inbox (And Spam Folder).
                            </p>
                            <button
                                onClick={() => nav('/')}
                                className="bg-gradient-to-r from-green-500 to-green-900 hover:from-green-600 hover:to-green-950 text-white font-semibold py-2 px-8 rounded-lg shadow-lg transition-all duration-300">
                                Return To Homepage
                            </button>
                        </div>
                    </div>
                ) : currentStep < 4 ? (
                    <div className='flex bg-white z-10 items-start justify-between w-[1330px] h-[auto] mt-10 rounded-xl border border-[#579B29]'>
                        <div className='w-[800px] h-[auto] pb-4 border border-[#EBEBEBEE] m-5 rounded-lg'>
                            <div className='flex items-center justify-between pr-5 bg-[linear-gradient(to_right,#299D3F,#123F22)] w-full h-[90px] rounded-tl-lg rounded-tr-lg'>
                                <h1 className='font-bold text-3xl text-white pl-4'>Registration Information 1</h1>
                                <p className='text-white font-light text-xl border bg-[#FFFFFF14] border-white rounded-md px-2'>PREMIUM TICKET - FREEIncl. 19% VAT</p>
                            </div>
                            {/* ====== form fields===== */}
                            <div>
                                <div className='w-[780px] h-[80px] flex items-center  justify-around mx-auto'>
                                    <div className='flex flex-col items-start gap-2  mt-6'>
                                        <label>First name <span className='text-red-500'>*</span></label>
                                        <input type='text'
                                            className='border border-[#D3D3D3] w-[350px] h-[50px] pl-4  focus:outline-none focus:ring-2 focus:ring-green-500' />
                                    </div>
                                    <div className='flex flex-col items-start gap-2  mt-6'>
                                        <label>Last name <span className='text-red-500'>*</span></label>
                                        <input type='text'
                                            className='border border-[#D3D3D3] w-[350px] h-[50px] pl-4  focus:outline-none focus:ring-2 focus:ring-green-500' />
                                    </div>
                                </div>

                                <div className='w-[780px] h-[80px] flex items-center mt-8 justify-around mx-auto'>
                                    <div className='flex flex-col items-start gap-2  mt-6'>
                                        <label>Country of residence <span className='text-red-500'>*</span></label>
                                        <select
                                            name="country"
                                            className="w-[350px] h-[50px] px-4 py-2 border border-gray-300 rounded bg-white text-black focus:outline-none focus:ring-2 focus:ring-green-500" >
                                            <option value="">Select Country</option>
                                            {countries.map((country, index) => (
                                                <option value={country} key={index}>
                                                    {country}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className='flex flex-col items-start gap-2  mt-6'>
                                        <label>Region <span className='text-red-500'>*</span></label>
                                        <select
                                            name="region"
                                            className="w-[350px] h-[50px] px-4 py-2 border border-gray-300 rounded bg-white text-black focus:outline-none focus:ring-2 focus:ring-green-500">
                                            <option value="">Select Region</option>
                                            <option value="Asia">Asia</option>
                                            <option value="Europe">Europe</option>
                                            <option value="North America">North America</option>
                                            <option value="South America">South America</option>
                                            <option value="Africa">Africa</option>
                                            <option value="Australia">Australia</option>
                                            <option value="Antarctica">Antarctica</option>
                                        </select>
                                    </div>
                                </div>

                                <div className='w-[780px] h-[80px] flex items-center mt-8  justify-around mx-auto'>
                                    <div className='flex flex-col items-start gap-2  mt-6'>
                                        <label>Email address <span className='text-red-500'>*</span></label>
                                        <input type='text'
                                            className='border border-[#D3D3D3] w-[350px] h-[50px] pl-4  focus:outline-none focus:ring-2 focus:ring-green-500' />
                                    </div>
                                    <div className='flex flex-col items-start gap-2  mt-6'>
                                        <label>Confirm Email address </label>
                                        <input type='text'
                                            className='border border-[#D3D3D3] w-[350px] h-[50px] pl-4  focus:outline-none focus:ring-2 focus:ring-green-500' />
                                    </div>
                                </div>

                                <div className='w-[780px] h-[80px] flex items-center mt-8  justify-around mx-auto'>
                                    <div className='flex flex-col items-start gap-2  mt-6'>
                                        <label>Nationality <span className='text-red-500'>*</span></label>
                                        <select
                                            name="nationality"
                                            className="w-[350px] h-[50px] px-4 py-2 border border-gray-300 rounded bg-white text-black focus:outline-none focus:ring-2 focus:ring-green-500"
                                        >
                                            <option value="">Select Nationality</option>
                                            <option value="Indian">Indian</option>
                                            <option value="American">American</option>
                                            <option value="British">British</option>
                                            <option value="Canadian">Canadian</option>
                                            <option value="Australian">Australian</option>
                                            <option value="German">German</option>
                                            <option value="French">French</option>
                                            <option value="Chinese">Chinese</option>
                                            <option value="Japanese">Japanese</option>
                                            <option value="Brazilian">Brazilian</option>
                                            <option value="Other">Other</option>
                                        </select>
                                    </div>

                                    <div className='flex flex-col items-start gap-2  '>
                                        <div className="flex flex-col items-start gap-2 mt-6">
                                            <label className="text-black text-sm font-medium">
                                                Mobile number <span className="text-red-500">*</span>
                                            </label>

                                            <div className="flex gap-2">
                                                <div className="flex items-center gap-2 border border-[#D3D3D3] w-[120px] h-[50px] pl-4 pr-2 rounded bg-white cursor-pointer">
                                                    <div className="w-4 h-3 bg-green-700 relative">
                                                        <div className="absolute left-0 top-0 h-full w-[33%] bg-[#008753]"></div>
                                                        <div className="absolute right-0 top-0 h-full w-[33%] bg-[#008753]"></div>
                                                    </div>
                                                    <span className="text-sm font-medium">+234</span>
                                                    <svg
                                                        className="w-4 h-4 text-gray-700 ml-auto"
                                                        fill="none"
                                                        stroke="currentColor"
                                                        viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                                    </svg>
                                                </div>

                                                <input
                                                    type="text"
                                                    placeholder="Enter phone number"
                                                    value={phoneNumber}
                                                    onChange={handlePhoneChange}
                                                    className="border border-[#D3D3D3] w-[230px] h-[50px] pl-4 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className='w-[780px] h-[80px] flex items-center mt-8  justify-around mx-auto'>
                                    <div className='flex flex-col items-start gap-2  mt-6'>
                                        <label>Company name <span className='text-red-500'>*</span></label>
                                        <input type='text'
                                            className='border border-[#D3D3D3] w-[350px] h-[50px] pl-4  focus:outline-none focus:ring-2 focus:ring-green-500' />
                                    </div>
                                    <div className='flex flex-col items-start gap-2  mt-6'>
                                        <label>Job title </label>
                                        <input type='text'
                                            className='border border-[#D3D3D3] w-[350px] h-[50px] pl-4  focus:outline-none focus:ring-2 focus:ring-green-500' />
                                    </div>
                                </div>


                                <div className='w-[780px] h-[80px] flex items-center mt-8 justify-around mx-auto'>
                                    <div className='flex flex-col items-start gap-2  mt-6'>
                                        <label>Company type <span className='text-red-500'>*</span></label>
                                        <select
                                            name="country"
                                            className="w-[350px] h-[50px] px-4 py-2 border border-gray-300 rounded bg-white text-black focus:outline-none focus:ring-2 focus:ring-green-500" >
                                            <option value="">Please select</option>
                                            {companies.map((country, index) => (
                                                <option value={country} key={index}>
                                                    {country}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className='flex flex-col items-start gap-2  mt-6'>
                                        <label>Industry <span className='text-red-500'>*</span></label>
                                        <select
                                            name="industry"
                                            className="w-[350px] h-[50px] px-4 py-2 border border-gray-300 rounded bg-white text-black focus:outline-none focus:ring-2 focus:ring-green-500">
                                            <option value="">Select Industry</option>
                                            <option value="Information Technology">Information Technology</option>
                                            <option value="Healthcare">Healthcare</option>
                                            <option value="Finance">Finance</option>
                                            <option value="Education">Education</option>
                                            <option value="Telecommunications">Telecommunications</option>
                                            <option value="Manufacturing">Manufacturing</option>
                                            <option value="Retail">Retail</option>
                                            <option value="Logistics & Transportation">Logistics & Transportation</option>
                                            <option value="Energy">Energy</option>
                                            <option value="Automotive">Automotive</option>
                                            <option value="Media & Entertainment">Media & Entertainment</option>
                                            <option value="Government">Government</option>
                                            <option value="Construction">Construction</option>
                                            <option value="Aerospace">Aerospace</option>
                                            <option value="Hospitality">Hospitality</option>
                                        </select>
                                    </div>
                                </div>

                            </div>
                            <div className='flex items-end mt-5 justify-between pr-10'>
                                <p className='pl-8  text-sm'>What products & services are you interested in? <span className='text-red-500'>*</span></p>
                                <button
                                    onClick={() => setIsProduct(!isProduct)}
                                    className="px-4 py-2 rounded-md bg-gradient-to-r cursor-pointer from-[#B80000] to-black text-white text-sm font-semibold tracking-wide">
                                    SELECT <span className="font-bold">SOLUTIONS/PRODUCTS</span>
                                </button>
                            </div>


                            {
                                products && (
                                    <div className="p-6 space-y-6">
                                        <div>
                                            <h2 className="text-lg font-semibold mb-3">Main Categories</h2>
                                            <div className="flex gap-4">
                                                <button className="bg-[#5E2B73] text-white font-medium px-6 py-2 rounded-full">
                                                    Artificial Intelligence & Robotics
                                                </button>
                                                <button className="bg-[#5E2B73] text-white font-medium px-6 py-2 rounded-full">
                                                    Artificial Intelligence & Robotics
                                                </button>
                                            </div>
                                        </div>

                                        <div>
                                            <h2 className="text-lg font-semibold mb-3">Sub Categories</h2>
                                            <div className="flex gap-4">
                                                <button className="border border-gray-300 text-gray-600 font-medium px-6 py-2 rounded-full">
                                                    Edge Computing
                                                </button>
                                                <button className="border border-gray-300 text-gray-600 font-medium px-6 py-2 rounded-full">
                                                    Cloud Computing
                                                </button>
                                                <button className="border border-gray-300 text-gray-600 font-medium px-6 py-2 rounded-full">
                                                    Cognitive Computing
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                )
                            }


                            <div className="flex flex-col mt-8 ml-8">
                                <label className="text-black text-sm font-medium mb-4">
                                    Select Workshop (Maximum 6 can Select)
                                </label>
                                <div className="grid grid-cols-2 gap-y-4 gap-x-12">
                                    {[
                                        'Global Leaders Forum !NEW (3 Days)',
                                        'Digital Cities (1 Day)',
                                        'GITEX Main Stage',
                                        'Edtech (1 Day)',
                                        'Artificial Intelligence & Robotics (15)',
                                        'Energy Transition (1 Day)',
                                        'Future Health !NEW (2 Days)',
                                        'Intelligent Connectivity (1 Day)',
                                        'Cybersecurity (4 Days)',
                                        'Digital Finance (1 Day)',
                                        'Future Health !NEW (2 Days)',
                                        'Future Mobility (1 Day)',
                                    ].map((workshop, index) => (
                                        <label key={index} className="inline-flex items-center space-x-2 text-sm">
                                            <input
                                                type="checkbox"
                                                className="form-checkbox w-5 h-5 text-green-600 border-gray-400 rounded"
                                            />
                                            <span>{workshop}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* ================ right box ======================== */}
                        <div className="w-[450px] rounded-xl shadow-2xl m-5 overflow-hidden bg-white">
                            <div className="bg-gradient-to-r from-[#39B54A] to-[#007F2E] h-[120px] relative flex items-start justify-between px-5 pt-4">
                                <img src={badge} className='h-15 mx-auto w-fit mt-3 pr-10' />
                                <div className="absolute bottom-[-42px] left-1/2 transform -translate-x-1/2">
                                    <div className="bg-gradient-to-r from-[#39B54A] to-[#123F22] text-white text-sm px-4 py-3 rounded-b-md font-medium shadow">
                                        Registration Information 1
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white pt-10 pb-6 px-6 text-center space-y-4 text-[#B0B0B0] font-semibold">
                                <div className="text-lg">FULL NAME</div>
                                <div className="text-sm font-normal">JOB TITLE</div>
                                <div className="text-sm font-normal">COMPANY NAME</div>
                                <div className="text-sm font-normal">COUNTRY OF RESIDENCE</div>
                            </div>

                            <div className="bg-white px-6 py-6 text-center space-y-2 shadow-md  [box-shadow:0px_2px_12px_8px_rgba(0,0,0,0.1)]">
                                <div className="text-gray-500 font-semibold text-sm tracking-wide">BADGE CATEGORY</div>
                                <div className="text-black font-extrabold text-xl tracking-wider">VISITOR</div>
                            </div>
                        </div>
                    </div>
                ) : (
                    // ================== promocode ==================
                    <div className='w-[1350px] h-[auto] bg-white pb-5 z-20 rounded-lg shadow-xl'>
                        <div className='bg-[linear-gradient(to_right,_#299D3F,_#123F22)] h-[80px] rounded-lg flex items-center justify-start px-6'>
                            <h1 className='text-white font-bold text-3xl'>Registration Summary</h1>
                        </div>

                        <div className='relative flex items-center justify-between px-6 py-5'>
                            <p className='font-medium text-lg'>PREMIUM TICKET X 2</p>
                            <p className='font-medium text-lg'>EUR 40.19</p>
                            <span className='bg-gray-200 w-[95%] h-[2px] absolute bottom-0 '></span>
                        </div>

                        <div className='relative flex items-center justify-between px-6 py-2'>
                            <p className='font-medium text-lg'>Student Ticket Access On Day 3 Only</p>
                            <p className='font-medium text-lg'>EUR 50 40 SUBJECT TO APPROVAL Incl. 19% </p>
                            <span className='bg-gray-200 w-[95%] h-[2px] absolute bottom-0 '></span>
                        </div>

                        {/* ============ promo input ============ */}
                        <div className="border border-green-200 bg-green-50 p-4 rounded-md mx-auto mt-4 w-[96%]">
                            <label className="text-green-700 font-semibold block mb-2">Have a promo code?</label>
                            <div className="flex">
                                <input
                                    type="text"
                                    placeholder="Enter Promo code"
                                    className="flex w-[90%] px-4 py-2 bg-white rounded-md border  border-gray-300 focus:outline-none" />
                                <button
                                    onClick={() => setPromoCode(true)}
                                    className="px-5 py-2 ml-4 cursor-pointer rounded-md text-white font-semibold bg-gradient-to-r from-[#B80000] to-black shadow">
                                    APPLY
                                </button>
                            </div>
                            {
                                promoCode && (
                                    <div className="rounded-md p-4 bg-green-50">
                                        <p className="text-green-700 font-medium mb-2">
                                            Promo code "GITEX15" applied successfully! Applied to 2 lowest-priced tickets!
                                        </p>

                                        <div className="flex justify-between items-start bg-white p-4 rounded-md shadow-sm">
                                            <div className="text-sm text-gray-700 space-y-1">
                                                <p>
                                                    Promo code applied: <span className="font-semibold text-green-700">GITEX15</span>
                                                </p>
                                                <p>
                                                    Promo code applied:{" "}
                                                    <span className="font-semibold text-green-700">15% (EUR 0.06 incl. VAT)</span>
                                                </p>
                                                <p>
                                                    Applied to:{" "}
                                                    <a href="#" className="text-green-700 underline">
                                                        2 lowest-priced tickets
                                                    </a>
                                                </p>
                                            </div>

                                            <button
                                                onClick={() => setPromoCode(false)}
                                                className="px-3 py-1 border border-red-500 text-red-500 rounded-md text-xs font-semibold hover:bg-red-50">
                                                REMOVE
                                            </button>
                                        </div>
                                    </div>
                                )
                            }
                        </div>

                        <div className='flex items-center justify-end px-6 mt-6'>
                            <p>Total:</p><h2 className='font-bold'>EUR 300 </h2><span className='font-light text-xs pl-1'>Incl. 19% VAT</span>
                        </div>

                        {/* ========== checkbox ============= */}
                        <div className="space-y-6 mt-6 px-4 text-md text-black">
                            <label className="flex items-start space-x-3">
                                <input
                                    type="checkbox"
                                    className="mt-1 w-5 h-5 border-2 border-black rounded-sm focus:ring-green-500"
                                />
                                <span>
                                    I have read and accept the{' '}
                                    <a href="#" className="text-red-600 underline">terms and conditions</a>,{' '}
                                    <a href="#" className="text-red-600 underline">Privacy Policy</a>, and consent that attendees under the age of 21 will not be admitted, and admission to the exhibition is restricted to trade and business professionals only, and students above 16 and below 18 can attend only if accompanied by school or faculty member
                                    <span className="text-red-500">*</span>
                                </span>
                            </label>

                            <label className="flex items-start space-x-3">
                                <input
                                    type="checkbox"
                                    className="mt-1 w-5 h-5 border-2 border-black rounded-sm focus:ring-green-500"
                                />
                                <span>
                                    I hereby consent the use of my data by the organiser, exhibitors and sponsors of DWTC & KAOUN International to delivering services and for marketing purposes. I am aware that I can object to the sending of newsletters at any time
                                    <span className="text-red-500">*</span>
                                </span>
                            </label>
                        </div>
                    </div>
                )
                }
            </div>
            <div className="flex justify-center gap-4 my-8">
                {!isComplete && (
                    <div className="flex justify-center gap-4 my-8">
                        {currentStep > 1 && (
                            <button
                                className="px-6 py-2 bg-gradient-to-r from-[#6C2B72] to-[#1B0B2E] cursor-pointer active:scale-95 transition-transform rounded-lg text-white font-bold"
                                onClick={() => setCurrentStep(prev => prev - 1)}
                            >
                                PREVIOUS
                            </button>
                        )}

                        {currentStep < totalSteps ? (
                            <button
                                className="px-6 py-2 rounded-md bg-gradient-to-r from-green-500 to-green-800 text-white font-semibold"
                                onClick={() => setCurrentStep(prev => prev + 1)}>
                                Next
                            </button>
                        ) : (
                            <button
                                className="px-6 py-2 bg-green-600 cursor-pointer active:scale-95 transition-transform rounded text-white font-semibold"
                                onClick={() => setIsComplete(true)}>
                                Finish
                            </button>
                        )}
                    </div>
                )}
            </div>
            {
                isProduct && (
                    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
                        <div className="bg-white rounded-2xl w-[1000px] shadow-lg overflow-hidden">
                            <div className=" relative px-6 py-4 bg-cover bg-center h-[80px] text-white font-bold text-lg flex justify-between items-center" style={{ backgroundImage: `url(${header})` }}>
                                <span>SELECT SOLUTIONS/PRODUCTS</span>
                                <button className="text-white text-2xl leading-none">×</button>
                            </div>

                            <div className="px-6 py-4 space-y-4 max-h-[500px] overflow-y-auto">
                                <input
                                    type="text"
                                    placeholder="Try Product/Service"
                                    className="w-full border rounded-md px-4 py-2 outline-none"
                                />

                                <p className="text-sm text-gray-700">
                                    I Am Interested In Sourcing The Following Solutions/Products?
                                    (Select Top 5) * Please Ensure You Have Chosen At Least One Category
                                    In Each Section
                                </p>

                                <div className="space-y-3">
                                    {options.map((item, i) => (
                                        <label
                                            key={i}
                                            className="flex items-start gap-3 cursor-pointer select-none"
                                        >
                                            <input
                                                type="checkbox"
                                                checked={selected.includes(item)}
                                                onChange={() => toggleOption(item)}
                                                className="mt-1 w-5 h-5"
                                            />
                                            <span
                                                className={`text-sm ${item.includes("(15)") ? "text-gray-400" : "text-gray-900"
                                                    }`}
                                            >
                                                {item}
                                            </span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            <div className="flex justify-end px-6 py-4 gap-4 ">
                                <button
                                    onClick={() => setIsProduct(false)}
                                    className="border border-black px-6 py-2 rounded cursor-pointer text-black font-semibold">
                                    CANCEL
                                </button>
                                <button
                                    onClick={handleProductCheck}
                                    className="bg-green-700 text-white px-6 py-2 cursor-pointer rounded font-semibold">
                                    APPLY
                                </button>
                            </div>
                        </div>
                    </div>
                )
            }
            <BottomBg />
        </div>
    )
}

export default Form