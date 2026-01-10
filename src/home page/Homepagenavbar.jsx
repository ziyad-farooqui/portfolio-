
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
// import { byPrefixAndName } from '@awesome.me/kit-KIT_CODE/icons'
import { GoPlus } from "react-icons/go";

const Homepagenavbar = () => {
    return (
        <>
            <div className=' bg-[#111] flex justify-center items-center h-15 w-full'>
                <button className='flex justify-center items-center hireme rounded-full w-55 h-10 shadow-xl/ shadow-[#219ebc] border-3 border-[#8ecae6] bg-[#219ebc] hover:bg-[#8ecae6]'>
                  Hire me   <GoPlus className="ml-1"/>
                </button>
             
                
            </div>
        </>
    )
}

export default Homepagenavbar
