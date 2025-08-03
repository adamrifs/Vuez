import React from 'react'
import PageBg from '../components/PageBg'
import card from '../assets/card.png'
import gitex from '../assets/gitex.png'
import image43 from '../assets/43.png'
import image32 from '../assets/32.png'
import crowd from '../assets/crowd.jpg'
import stage from '../assets/stage.jpg'
import group from '../assets/Group.png'
import { FaLongArrowAltRight } from "react-icons/fa";
import { FcOk } from "react-icons/fc";
import BottomBg from '../components/BottomBg'
import { useNavigate } from 'react-router-dom'

const Ticket = () => {
    const nav = useNavigate()

    return (
        <div className='overflow-x-hidden font-poppins '>
            <PageBg />
            <div className='min-h-screen flex flex-wrap gap-2 justify-center items-center p-5'>
                {/* ==================== card ======================= */}
                <div className=' relative w-[480px] h-[420px] my-7 bg-center bg-cover rounded-[36px] overflow-hidden'>
                    <div className="absolute inset-0 bg-center bg-cover" style={{ backgroundImage: `url(${card})` }}></div>
                    <div className="absolute inset-0 backdrop-blur-sm bg-black/5 bg-gradient-to-t from-black/60 via-black/30 to-transparent"></div>
                    <div className="relative z-10 text-white">
                        <div className='bg-[linear-gradient(to_right,#5B2A7C,#431B5A)] h-[85px] bg-cover bg-center'>
                            <div className='bg-cover bg-center w-[200px] h-[85px] absolute right-0' style={{ backgroundImage: `url(${group})` }}></div>
                            <div className='bg-cover bg-center w-[200px] h-[85px] absolute left-0' style={{ backgroundImage: `url(${group})` }}></div>
                            <h2 className='pt-4 pl-8 font-bold text-2xl'>VISITOR 3 DAY ACCESS TICKET</h2>
                            <h4 className='pl-8 text-[#E6FF00] font-semibold mt-1 text-base'>VIEW DETAILS<FaLongArrowAltRight className='inline ml-2 align-middle' /></h4>
                        </div>
                        <div className='w-[390px] pt-[60px] pl-10'>
                            <p className='font-normal text-base'>Visitor Passes provide <span className='text-[#26FF51]'>3 days access</span> to GITEX NIGERIA exhibition and all free conference</p>
                            <img src={gitex} className='w-[165px] h-[61px] mt-8' />
                        </div>
                        <div className='h-px w-[90%] mx-auto mt-10 bg-gradient-to-r from-white via-gray-500 to to-black opacity-40'></div>
                        {/* ============= card bottom =================== */}
                        <div className='flex justify-around items-center '>
                            <div className='flex justify-start items-center  pt-4'>
                                <h3 className='text-base font-bold'>USD</h3>
                                <img src={image43} className='w-18 object-cover' />
                                <img src={image32} className='w-[50px] h-[26px]' />
                                <p className='font-normal text-[12px] pl-4'>Incl. 20% VAT</p>
                            </div>
                            <div class="flex items-center border border-white rounded-md overflow-hidden text-black w-30 h-8 mt-2 cursor-pointer">
                                <div class="bg-transparant text-white px-3 py-1 w-1/3 text-center text-lg" onClick={() => nav('/form')}>-</div>
                                <div class="bg-white text-center w-1/3 text-xl font-semibold py-1">25</div>
                                <div class="bg-transparant text-white px-3 py-1 w-1/3 text-center text-lg" onClick={() => nav('/form')}>+</div>
                            </div>
                            <div className='absolute top-[50%] w-[50px] h-[50px] rounded-full left-[-25px] bg-white'></div>
                            <div className='absolute top-[50%] w-[50px] h-[50px] rounded-full right-[-25px] bg-white'></div>
                            <div></div>
                        </div>
                    </div>
                </div>

                {/* ==================== card ======================= */}
                <div className=' relative w-[480px] h-[420px] bg-center bg-cover rounded-[36px] overflow-hidden'>
                    <div className="absolute inset-0 bg-center bg-cover" style={{ backgroundImage: `url(${crowd})` }}></div>
                    <div className="absolute inset-0 backdrop-blur-sm bg-black/5 bg-gradient-to-t from-black/60 via-black/30 to-transparent"></div>
                    <div className="relative z-10 text-white">
                        <div className='bg-[linear-gradient(to_right,#F77B00,#C11414)] w-full h-[85px] '>
                            <div className='bg-cover bg-center w-[200px] h-[85px] absolute right-0' style={{ backgroundImage: `url(${group})` }}></div>
                            <div className='bg-cover bg-center w-[200px] h-[85px] absolute left-0' style={{ backgroundImage: `url(${group})` }}></div>
                            <h2 className='pt-4 pl-8 font-bold text-2xl'>VISITOR 3 DAY ACCESS TICKET</h2>
                            <h4 className='pl-8 text-[#E6FF00] font-semibold mt-1 text-base'>VIEW DETAILS<FaLongArrowAltRight className='inline ml-2 align-middle' /></h4>
                        </div>
                        <div className='w-[390px] pt-[10px] pl-10'>
                            <p className='font-normal text-base'>Visitor Passes provide <span className='text-[#26FF51]'>3 days access</span> to GITEX NIGERIA exhibition and all free conference</p>
                            <div className='w-[400px] h-[150px] flex gap-1 flex-wrap pt-4'>
                                <p className='flex items-center gap-1 border border-white p-1 w-fit px-2 text-sm font-light rounded-full'><FcOk />Access to ConneXions & Investor Lounge</p>
                                <p className='flex items-center gap-1 border border-white p-1 w-fit px-2 text-sm font-light rounded-full'><FcOk />Network Events</p>
                                <p className='flex items-center gap-1 border border-white p-1 w-fit px-2 text-sm font-light rounded-full'><FcOk />All Conference Tracks</p>
                                <p className='flex items-center gap-1 border border-white p-1 w-fit px-2 text-sm font-light rounded-full'><FcOk />All Masterclasses </p>
                                <p className='flex items-center gap-1 border border-white p-1 w-fit px-2 text-sm font-light rounded-full'><FcOk />3 Days Access to the Show</p>
                                <p className='flex items-center gap-1 border border-white p-1 w-fit px-2 text-sm font-light rounded-full'><FcOk />Access to Dubai Internet City Lounge</p>
                            </div>
                        </div>
                        <div className='h-px w-[90%] mx-auto mt-10 bg-gradient-to-r from-white via-gray-500 to to-black opacity-40'></div>
                        {/* ============= card bottom =================== */}
                        <div className='flex justify-around items-center w-full px-10'>
                            <div className='flex flex-col justify-start items-start  pt-4'>
                                <h3 className='text-base font-bold'>FREE</h3>
                                <p className='font-normal text-[12px] '>Incl. 19% VAT</p>
                            </div>
                            <div class="flex items-center border border-white rounded-md overflow-hidden ml-auto text-black w-30 h-8 mt-2 cursor-pointer">
                                <div class="bg-transparant text-white px-3 py-1 w-1/3 text-center text-lg" onClick={() => nav('/form')}>-</div>
                                <div class="bg-white text-center w-1/3 text-xl font-semibold py-1">25</div>
                                <div class="bg-transparant text-white px-3 py-1 w-1/3 text-center text-lg" onClick={() => nav('/form')}>+</div>
                            </div>
                            <div className='absolute top-[50%] w-[50px] h-[50px] rounded-full left-[-25px] bg-white'></div>
                            <div className='absolute top-[50%] w-[50px] h-[50px] rounded-full right-[-25px] bg-white'></div>
                            <div></div>
                        </div>
                    </div>
                </div>

                {/* ==================== card ======================= */}
                <div className=' relative w-[480px] h-[420px] bg-center bg-cover rounded-[36px] overflow-hidden'>
                    <div className='bg-[linear-gradient(to_top_right,#04270F,#16F25C)] rotate-[-45deg] flex items-center justify-center absolute top-0 left-[-65px] h-[85px] shadow-2xl w-50 z-20'>
                        <h2 className='text-white font-bold text-base mt-2'>EXCLUSIVE</h2>
                    </div>
                    <div className="absolute inset-0 bg-center bg-cover" style={{ backgroundImage: `url(${stage})` }}></div>
                    <div className="absolute inset-0 backdrop-blur-sm bg-black/5 bg-gradient-to-t from-black/60 via-black/30 to-transparent"></div>
                    <div className="relative z-10 text-white">
                        <div className='bg-[linear-gradient(to_right,#213f10,#0A1D0A)] w-full h-[85px] '>
                            <div className='bg-cover bg-center w-[200px] h-[85px] absolute right-0' style={{ backgroundImage: `url(${group})` }}></div>
                            <div className='bg-cover bg-center w-[200px] h-[85px] absolute left-0' style={{ backgroundImage: `url(${group})` }}></div>
                            <h2 className='pt-4 pl-28 font-bold text-2xl'>VISITOR 3 DAY ACCESS TICKET</h2>
                            <h4 className='pl-28 text-[#E6FF00] font-semibold mt-1 text-base'>VIEW DETAILS<FaLongArrowAltRight className='inline ml-2 align-middle' /></h4>
                        </div>
                        <div className='w-[390px] pt-[10px] pl-10'>
                            <p className='font-normal text-base'>Visitor Passes provide <span className='text-[#26FF51]'>3 days access</span> to GITEX NIGERIA exhibition and all free conference</p>
                            <div className='w-[400px] h-[150px] flex gap-1 flex-wrap pt-4'>
                                <p className='flex items-center gap-1 border border-white p-1 w-fit px-2 text-sm font-light rounded-full'><FcOk />Access to ConneXions & Investor Lounge</p>
                                <p className='flex items-center gap-1 border border-white p-1 w-fit px-2 text-sm font-light rounded-full'><FcOk />Network Events</p>
                                <p className='flex items-center gap-1 border border-white p-1 w-fit px-2 text-sm font-light rounded-full'><FcOk />All Conference Tracks</p>
                                <p className='flex items-center gap-1 border border-white p-1 w-fit px-2 text-sm font-light rounded-full'><FcOk />All Masterclasses </p>
                                <p className='flex items-center gap-1 border border-white p-1 w-fit px-2 text-sm font-light rounded-full opacity-30'><FcOk />3 Days Access to the Show</p>
                                <p className='flex items-center gap-1 border border-white p-1 w-fit px-2 text-sm font-light rounded-full opacity-30'><FcOk />Access to Dubai Internet City Lounge</p>
                            </div>
                        </div>
                        <div className='h-px w-[90%] mx-auto mt-10 bg-gradient-to-r from-white via-gray-500 to to-black opacity-40'></div>
                        {/* ============= card bottom =================== */}
                        <div className='flex justify-around items-center w-full px-10'>
                            <div className='flex flex-col justify-start items-start  pt-4'>
                                <h3 className='text-base font-bold'>FREE</h3>
                                <p className='font-normal text-[12px] '>Incl. 19% VAT</p>
                            </div>
                            <div class="flex items-center border border-white rounded-md overflow-hidden ml-auto text-black w-30 h-8 mt-2 cursor-pointer">
                                <div class="bg-transparant text-white px-3 py-1 w-1/3 text-center text-lg" onClick={() => nav('/form')}>-</div>
                                <div class="bg-white text-center w-1/3 text-xl font-semibold py-1">25</div>
                                <div class="bg-transparant text-white px-3 py-1 w-1/3 text-center text-lg" onClick={() => nav('/form')}>+</div>
                            </div>
                            <div className='absolute top-[50%] w-[50px] h-[50px] rounded-full left-[-25px] bg-white'></div>
                            <div className='absolute top-[50%] w-[50px] h-[50px] rounded-full right-[-25px] bg-white'></div>
                            <div></div>
                        </div>
                    </div>
                </div>

                {/* ==================== card ======================= */}
                <div className=' relative w-[480px] h-[420px] bg-center bg-cover rounded-[36px] overflow-hidden'>
                    <div className='bg-[linear-gradient(to_top_right,#04270F,#16F25C)] rotate-[-45deg] flex items-center justify-center absolute top-0 left-[-65px] h-[85px] shadow-2xl w-50 z-20'>
                        <h2 className='text-white font-bold text-base mt-2'>BEST <br />SELLER</h2>
                    </div>
                    <div className="absolute inset-0 bg-center bg-cover" style={{ backgroundImage: `url(${crowd})` }}></div>
                    <div className="absolute inset-0 backdrop-blur-sm bg-black/5 bg-gradient-to-t from-black/60 via-black/30 to-transparent"></div>
                    <div className="relative z-10 text-white">
                        <div className='bg-[linear-gradient(to_right,#a30707,#5d0000)] w-full h-[85px] '>
                            <div className='bg-cover bg-center w-[200px] h-[85px] absolute right-0' style={{ backgroundImage: `url(${group})` }}></div>
                            <div className='bg-cover bg-center w-[200px] h-[85px] absolute left-0' style={{ backgroundImage: `url(${group})` }}></div>
                            <h2 className='pt-4 pl-28 font-bold text-2xl'>VISITOR 3 DAY ACCESS TICKET</h2>
                            <h4 className='pl-28 text-[#E6FF00] font-semibold mt-1 text-base'>VIEW DETAILS<FaLongArrowAltRight className='inline ml-2 align-middle' /></h4>
                        </div>
                        <div className='w-[390px] pt-[10px] pl-10'>
                            <p className='font-normal text-base'>Visitor Passes provide <span className='text-[#26FF51]'>3 days access</span> to GITEX NIGERIA exhibition and all free conference</p>
                            <div className='w-[400px] h-[150px] flex gap-1 flex-wrap pt-4'>
                                <p className='flex items-center gap-1 border border-white p-1 w-fit px-2 text-sm font-light rounded-full'><FcOk />Access to ConneXions & Investor Lounge</p>
                                <p className='flex items-center gap-1 border border-white p-1 w-fit px-2 text-sm font-light rounded-full'><FcOk />Network Events</p>
                                <p className='flex items-center gap-1 border border-white p-1 w-fit px-2 text-sm font-light rounded-full'><FcOk />All Conference Tracks</p>
                                <p className='flex items-center gap-1 border border-white p-1 w-fit px-2 text-sm font-light rounded-full'><FcOk />All Masterclasses </p>
                                <p className='flex items-center gap-1 border border-white p-1 w-fit px-2 text-sm font-light rounded-full '><FcOk />3 Days Access to the Show</p>
                                <p className='flex items-center gap-1 border border-white p-1 w-fit px-2 text-sm font-light rounded-full '><FcOk />Access to Dubai Internet City Lounge</p>
                            </div>
                        </div>
                        <div className='h-px w-[90%] mx-auto mt-10 bg-gradient-to-r from-white via-gray-500 to to-black opacity-40'></div>
                        {/* ============= card bottom =================== */}
                        <div className='flex justify-around items-center w-full px-10'>
                            <div className='flex flex-col justify-start items-start  pt-4'>
                                <h3 className='text-base font-bold'>FREE</h3>
                                <p className='font-normal text-[12px] '>Incl. 19% VAT</p>
                            </div>
                            <div class="flex items-center border border-white rounded-md overflow-hidden ml-auto text-black w-30 h-8 mt-2 cursor-pointer">
                                <div class="bg-transparant text-white px-3 py-1 w-1/3 text-center text-lg" onClick={() => nav('/form')}>-</div>
                                <div class="bg-white text-center w-1/3 text-xl font-semibold py-1">25</div>
                                <div class="bg-transparant text-white px-3 py-1 w-1/3 text-center text-lg" onClick={() => nav('/form')}>+</div>
                            </div>
                            <div className='absolute top-[50%] w-[50px] h-[50px] rounded-full left-[-25px] bg-white'></div>
                            <div className='absolute top-[50%] w-[50px] h-[50px] rounded-full right-[-25px] bg-white'></div>
                            <div></div>
                        </div>
                    </div>
                </div>

                {/* ==================== card ======================= */}
                <div className=' relative w-[480px] h-[420px] bg-center bg-cover rounded-[26px] overflow-hidden'>
                    <div className="absolute inset-0 bg-center bg-cover" style={{ backgroundImage: `url(${crowd})` }}></div>
                    <div className="absolute inset-0 backdrop-blur-sm bg-black/5 bg-gradient-to-t from-black/60 via-black/30 to-transparent"></div>
                    <div className="relative z-10 text-white">
                        <div className='bg-[linear-gradient(to_right,#43a509,#0f6c1f)] w-full h-[85px] '>
                            <div className='bg-cover bg-center w-[200px] h-[85px] absolute right-0' style={{ backgroundImage: `url(${group})` }}></div>
                            <div className='bg-cover bg-center w-[200px] h-[85px] absolute left-0' style={{ backgroundImage: `url(${group})` }}></div>
                            <h2 className='pt-4 pl-8 font-bold text-2xl'>VISITOR 3 DAY ACCESS TICKET</h2>
                            <h4 className='pl-8 text-[#E6FF00] font-semibold mt-1 text-base'>VIEW DETAILS<FaLongArrowAltRight className='inline ml-2 align-middle' /></h4>
                        </div>
                        <div className='w-[390px] pt-[10px] pl-10'>
                            <p className='font-normal text-base'>Visitor Passes provide <span className='text-[#26FF51]'>3 days access</span> to GITEX NIGERIA exhibition and all free conference</p>
                            <div className='w-[400px] h-[150px] flex gap-1 flex-wrap pt-4'>
                                <p className='flex items-center gap-1 border border-white p-1 w-fit px-2 text-sm font-light rounded-full'><FcOk />Access to ConneXions & Investor Lounge</p>
                                <p className='flex items-center gap-1 border border-white p-1 w-fit px-2 text-sm font-light rounded-full'><FcOk />Network Events</p>
                                <p className='flex items-center gap-1 border border-white p-1 w-fit px-2 text-sm font-light rounded-full'><FcOk />All Conference Tracks</p>
                                <p className='flex items-center gap-1 border border-white p-1 w-fit px-2 text-sm font-light rounded-full'><FcOk />All Masterclasses </p>
                                <p className='flex items-center gap-1 border border-white p-1 w-fit px-2 text-sm font-light rounded-full'><FcOk />3 Days Access to the Show</p>
                                <p className='flex items-center gap-1 border border-white p-1 w-fit px-2 text-sm font-light rounded-full'><FcOk />Access to Dubai Internet City Lounge</p>
                            </div>
                        </div>
                        <div className='h-px w-[90%] mx-auto mt-10 bg-gradient-to-r from-white via-gray-500 to to-black opacity-40'></div>
                        {/* ============= card bottom =================== */}
                        <div className='flex justify-around items-center w-full px-10'>
                            <div className='flex flex-col justify-start items-start  pt-4'>
                                <h3 className='text-base font-bold'>FREE</h3>
                                <p className='font-normal text-[12px] '>Incl. 19% VAT</p>
                            </div>
                            <div class="flex items-center border border-white rounded-md overflow-hidden ml-auto text-black w-30 h-8 mt-2 cursor-pointer">
                                <div class="bg-transparant text-white px-3 py-1 w-1/3 text-center text-lg" onClick={() => nav('/form')}>-</div>
                                <div class="bg-white text-center w-1/3 text-xl font-semibold py-1">25</div>
                                <div class="bg-transparant text-white px-3 py-1 w-1/3 text-center text-lg" onClick={() => nav('/form')}>+</div>
                            </div>
                            <div className='absolute top-[50%] w-[50px] h-[50px] rounded-full left-[-25px] bg-white'></div>
                            <div className='absolute top-[50%] w-[50px] h-[50px] rounded-full right-[-25px] bg-white'></div>
                            <div></div>
                        </div>
                    </div>
                </div>

                {/* ==================== card ======================= */}
                <div className=' relative w-[480px] h-[420px] bg-center bg-cover rounded-[26px] overflow-hidden'>
                    <div className="absolute inset-0 bg-center bg-cover" style={{ backgroundImage: `url(${stage})` }}></div>
                    <div className="absolute inset-0 backdrop-blur-sm bg-black/5 bg-gradient-to-t from-black/60 via-black/30 to-transparent"></div>
                    <div className="relative z-10 text-white">
                        <div className='bg-[linear-gradient(to_right,#00468c,#012f7a)] w-full h-[85px] '>
                            <div className='bg-cover bg-center w-[200px] h-[85px] absolute right-0' style={{ backgroundImage: `url(${group})` }}></div>
                            <div className='bg-cover bg-center w-[200px] h-[85px] absolute left-0' style={{ backgroundImage: `url(${group})` }}></div>
                            <h2 className='pt-4 pl-8 font-bold text-2xl'>VISITOR 3 DAY ACCESS TICKET</h2>
                            <h4 className='pl-8 text-[#E6FF00] font-semibold mt-1 text-base'>VIEW DETAILS<FaLongArrowAltRight className='inline ml-2 align-middle' /></h4>
                        </div>
                        <div className='w-[390px] pt-[10px] pl-10'>
                            <p className='font-normal text-base'>Visitor Passes provide <span className='text-[#26FF51]'>3 days access</span> to GITEX NIGERIA exhibition and all free conference</p>
                            <div className='w-[400px] h-[150px] flex gap-1 flex-wrap pt-4'>
                                <p className='flex items-center gap-1 border border-white p-1 w-fit px-2 text-sm font-light rounded-full'><FcOk />Access to ConneXions & Investor Lounge</p>
                                <p className='flex items-center gap-1 border border-white p-1 w-fit px-2 text-sm font-light rounded-full'><FcOk />Network Events</p>
                                <p className='flex items-center gap-1 border border-white p-1 w-fit px-2 text-sm font-light rounded-full'><FcOk />All Conference Tracks</p>
                                <p className='flex items-center gap-1 border border-white p-1 w-fit px-2 text-sm font-light rounded-full'><FcOk />All Masterclasses </p>
                                <p className='flex items-center gap-1 border border-white p-1 w-fit px-2 text-sm font-light rounded-full opacity-30'><FcOk />3 Days Access to the Show</p>
                                <p className='flex items-center gap-1 border border-white p-1 w-fit px-2 text-sm font-light rounded-full opacity-30'><FcOk />Access to Dubai Internet City Lounge</p>
                            </div>
                        </div>
                        <div className='h-px w-[90%] mx-auto mt-10 bg-gradient-to-r from-white via-gray-500 to to-black opacity-40'></div>
                        {/* ============= card bottom =================== */}
                        <div className='flex justify-around items-center w-full px-10'>
                            <div className='flex flex-col justify-start items-start  pt-4'>
                                <h3 className='text-base font-bold'>FREE</h3>
                                <p className='font-normal text-[12px] '>Incl. 19% VAT</p>
                            </div>
                            <div class="flex items-center border border-white rounded-md overflow-hidden ml-auto text-black w-30 h-8 mt-2 cursor-pointer">
                                <div class="bg-transparant text-white px-3 py-1 w-1/3 text-center text-lg" onClick={() => nav('/form')}>-</div>
                                <div class="bg-white text-center w-1/3 text-xl font-semibold py-1">25</div>
                                <div class="bg-transparant text-white px-3 py-1 w-1/3 text-center text-lg" onClick={() => nav('/form')}>+</div>
                            </div>
                            <div className='absolute top-[50%] w-[50px] h-[50px] rounded-full left-[-25px] bg-white'></div>
                            <div className='absolute top-[50%] w-[50px] h-[50px] rounded-full right-[-25px] bg-white'></div>
                            <div></div>
                        </div>
                    </div>
                </div>

            </div>
            <BottomBg />
            <div className='flex justify-end items-center gap-10 px-5 bg-[linear-gradient(to_right,#299D3F,#123F22)] h-[120px] fixed bottom-0 z-20 w-full'>
                <div className=''>
                    <p className='text-white font-normal text-[18px]'>Total:<span className='font-bold text-2xl'>EUR 0</span> incl. 19% VAT
                        <br /><span className='text-[12px]'>View ticket summary</span>
                    </p>
                </div>
                <button
                    onClick={() => nav('/form')}
                    className='bg-white rounded-xl py-2 px-7 font-bold cursor-pointer border-2 border-white hover:bg-transparent hover:text-white transition hover:border-2 '>
                    Buy Now</button>
            </div>
        </div>
    )
}

export default Ticket