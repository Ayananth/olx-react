import './Navbar.css'
import logo from '../../assets/symbol.png'
import search from '../../assets/search1.svg'
import arrow from '../../assets/arrow-down.svg'
import searchWt from '../../assets/search.svg'
import {useAuthState} from 'react-firebase-hooks/auth'
import { auth, logout } from '../Firebase/Firebase'
import addBtn from '../../assets/addButton.png'
import { Dropdown, DropdownItem } from "flowbite-react";
import { Link } from 'react-router-dom'


const Navbar = (props) => {
    const toggleModal = props.toggleModal
    const toggleModalSell = props.toggleModalSell
    const [user] = useAuthState(auth)


  return (
    <div>
           <nav className="fixed z-50 w-full  p-2 pl-3 pr-3 shadow-md bg-slate-100 border-b-4 border-solid border-b-white">
            <Link to="/">
                 <img src={logo} alt="" className='w-12 ' />
            </Link>
                <div className='relative location-search  ml-5'>
                    <img src={search} alt="" className='absolute top-4 left-2 w-5' />
                    <input placeholder='Search city, area, or locality...' className='w-[50px] sm:w-[150px] md:w-[250] lg:w-[270px] p-3 pl-8 pr-8 border-black border-solid border-2 rounded-md placeholder:text-ellipsis focus:outline-none focus:border-teal-300' type="text" />
                    <img  src={arrow} alt="" className='absolute top-4 right-3 w-5 cursor-pointer' />
                </div>

                <div className="ml-5 mr-2 relative w-full main-search">
                    <input placeholder='Find Cars, Mobile Phones, and More...' className='w-full p-3 border-black border-solid border-2 rounded-md placeholder:text-ellipsis focus:outline-none focus:border-teal-300' type="text" />
                    <div style={{ backgroundColor: '#002f34' }} className="flex justify-center items-center absolute top-0 right-0 h-full rounded-e-md w-12">
                        <img className="w-5 filter invert" src={searchWt} alt="Search Icon" />
                    </div>
                </div>

                <div className="mx-1 sm:ml-5 sm:mr-5 relative lang">
                    <p className="font-bold mr-3" >English</p>
                    <img src={arrow} alt="" className='w-5 cursor-pointer' />
                </div>

                {!user ? (
                    <p className='font-bold underline ml-5 cursor-pointer' onClick={toggleModal} style={{color: '#002f34'}}>Login</p>
                ) : (


                    <Dropdown 
                    size='lg'

theme={
{
  "floating": {
    "animation": "transition-opacity",
    "arrow": {
      "base": "absolute z-10 h-2 w-2 rotate-45",
      "style": {
        "dark": "bg-gray-900 dark:bg-gray-700",
        "light": "bg-white",
        "auto": "bg-white dark:bg-gray-700"
      },
      "placement": "-4px"
    },
    "base": "z-10 w-fit divide-y divide-gray-100 rounded shadow focus:outline-none",
    "content": "py-1 text-sm text-black dark:text-black",
    "divider": "my-1 h-px bg-gray-100 dark:bg-gray-600",
    "header": "block px-4 py-2 text-sm text-gray-700 dark:text-gray-200",
    "hidden": "invisible opacity-0",
    "item": {
      "container": "",
      "base": "flex w-64 cursor-pointer items-center justify-start px-4 py-2 text-sm text-black-700 hover:bg-gray-100 focus:bg-blue-100 focus:outline-none dark:text-black-200 dark:hover:bg-blue-600 dark:hover:text-white dark:focus:bg-blue-600 dark:focus:text-white",
      "icon": "mr-2 h-4 w-4"
    },
    "style": {
      "dark": "bg-gray-900 text-black dark:bg-gray-700",
      "light": "border border-gray-200 bg-white text-black",
      "auto": "border border-white bg-white text-black dark:border-none dark:bg-white dark:text-black"
    },
    "target": "w-fit"
  },
  "inlineWrapper": "flex items-center"
}
}





                    renderTrigger={() => (
                                    <div className='relative ml-2'>
                                        <div className='rounded-full bg-[#C5175C] flex items-center justify-center w-12 h-12'>
                                            <p className='font-bold cursor-pointer text-white'>{user.displayName?.split(' ')[0].slice(0,1) }</p>
                                        </div>
                                    </div>
                    )}>

                     <Link to='/myads'><DropdownItem>My Ads</DropdownItem></Link>
                    <DropdownItem onClick={()=>logout()}>Logout</DropdownItem>
                    </Dropdown>
                                )}

              <img src={addBtn} onClick={toggleModalSell}
               className='w-24 mx-1 sm:ml-5 sm:mr-5 shadow-xl rounded-full cursor-pointer'
                alt="" />

            </nav>

            <div className='w-full relative z-0 flex shadow-md p-2 pt-20 pl-10 pr-10 sm:pl-44 md:pr-44 sub-lists'>
                <ul className='list-none flex items-center justify-between w-full'>
                    <div  className='flex flex-shrink-0'>
                        <p  className='font-semibold uppercase all-cats'> All categories</p>
                        <img className='w-4 ml-2' src={arrow} alt="" />

                    </div>

                    <li>Cars</li>
                    <li>Motorcycles</li>
                    <li>Mobile Phones</li>
                    <li>For sale : Houses & Apartments</li>
                    <li>Scooter</li>
                    <li>Commercial & Other Vehicles</li>
                    <li>For rent : Houses & Apartments</li>

                </ul>

            </div>


          
    </div>
  )
}

export default Navbar;