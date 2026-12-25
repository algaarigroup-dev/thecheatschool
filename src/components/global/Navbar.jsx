import React, { useState } from "react";
import logo from "../../../public/the-cheat-school-2.png";
import { Link, NavLink, useNavigate } from "react-router-dom";
import Hamburger from "hamburger-react";
import { ChevronDown, ChevronUp } from "lucide-react";

const Navbar = () => {
  const [isOpen, setOpen] = useState(false);
  const [isCoursesOpen, setIsCoursesOpen] = useState(false);
  const activeClassName = "text-primary font-bold";
  const inactiveClassName = "text-black dark:text-white duration-300 hover:text-red-500 dark:hover:text-red-500";
  const navigate = useNavigate();

  const navItems = [
  { to: "/", label: "HOME" },
  { to: "blogs", label: "BLOGS" },
  { to: "events", label: "EVENTS" },
  { to: "/contact-us", label: "CONTACT US" }];


  const coursesItems = [
  { to: "/civil-engineering", label: "Civil Engineering" },
  { to: "/french-b2", label: "French (B2)" },
  { to: "/ai-engineering", label: "AI Engineering (soon)" }];


  const handleCourseClick = (to) => {
    navigate(to);
    setIsCoursesOpen(false);
    setOpen(false);
  };

  return (
    <div className="top-0 left-0 z-50 m-2 fixed w-[calc(100%-16px)] shadow-xl dark:bg-white/2 bg-white/30 backdrop-blur-lg rounded-xl">
      <div className="container p-0.5">
        <div className="flex items-center justify-between">
          <Link to="/" aria-label="The Cheat School home"><img src={logo} alt="The Cheat School" className="object-contain h-[80px] ml-4" /></Link>

          {}
          <div className="hidden md:flex items-center space-x-10 mr-6">
            <ul className="flex flex-row font-bold text-2xl space-x-10 font-primary cursor-pointer">

              {}
              <li>
                <NavLink
                  className={({ isActive }) =>
                  isActive ? activeClassName : inactiveClassName
                  }
                  to="/">
                  
                 HOME
                </NavLink>
              </li>

              {}
              <li
                className="relative"
                onMouseEnter={() => setIsCoursesOpen(true)}
                onMouseLeave={() => setIsCoursesOpen(false)}>
                
                <button aria-expanded={isCoursesOpen} onClick={() => setIsCoursesOpen(true)} className={`flex items-center gap-1 cursor-pointer ${inactiveClassName}`}>
                  COURSES
                  {isCoursesOpen ?
                  <ChevronUp className="w-4 h-4" /> :

                  <ChevronDown className="w-4 h-4" />
                  }
                </button>

                                  {isCoursesOpen &&
                  <div
                    className="absolute top-full left-0 w-52 bg-white/90 backdrop-blur-sm rounded-xl shadow-xl border border-gray-200">
                    
                      <div className="py-2">
                        {coursesItems.map((course) =>
                      <button
                        key={course.to}
                        onClick={() => handleCourseClick(course.to)}
                        className="w-full text-left px-4 py-2 text-lg font-semibold text-black hover:bg-red-50 hover:text-red-500 transition-colors duration-300">
                        
                            {course.label}
                          </button>
                      )}
                      </div>
                    </div>
                  }
                              </li>

              {}
              {navItems.slice(1).map((item) =>
              <li key={item.to}>  
                  <NavLink
                  className={({ isActive }) =>
                  isActive ? activeClassName : inactiveClassName
                  }
                  to={item.to}>
                  
                    {item.label}
                  </NavLink>
                </li>
              )}
            </ul>
            {}
          </div>

          {}
          <div className="flex items-center space-x-4 md:hidden">
            {





            }
            {} 
            <Hamburger toggled={isOpen} toggle={setOpen} />
          </div>
        </div>

        {}
                  {isOpen &&
          <div
            className="md:hidden rounded-2xl fixed inset-0 z-40">
            
              <div
              className="absolute rounded-2xl inset-0"
              onClick={() => setOpen(false)} />
            

              <nav
              className="relative z-50 bg-white/90 backdrop-blur-sm rounded-2xl w-full top-21 p-8 flex flex-col items-center">
              
                <ul className="flex flex-col font-primary text-xl items-center gap-6 w-full max-w-sm">

                  {}
                  <li
                  className="w-full">
                  
                    <NavLink
                    to="/"
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                    `${
                    isActive ? activeClassName : inactiveClassName} block w-full text-center text-lg font-semibold`

                    }>
                    
                      HOME
                    </NavLink>
                  </li>

                  {}
                  <li
                  className="w-full">
                  
                    <div className="text-center">
                      <button
                      onClick={() => setIsCoursesOpen(!isCoursesOpen)}
                      className={`${inactiveClassName} flex items-center justify-center gap-1 w-full text-lg font-semibold`}>
                      
                        COURSES
                        {isCoursesOpen ?
                      <ChevronUp className="w-4 h-4" /> :

                      <ChevronDown className="w-4 h-4" />
                      }
                      </button>

                                              {isCoursesOpen &&
                      <div
                        className="mt-2 bg-white/80 backdrop-blur-sm rounded-lg border border-gray-200">
                        
                            <div className="py-2">
                              {coursesItems.map((course) =>
                          <button
                            key={course.to}
                            onClick={() => handleCourseClick(course.to)}
                            className="w-full text-center px-4 py-2 text-lg font-semibold text-black hover:bg-red-50 hover:text-red-500 transition-colors duration-300">
                            
                                  {course.label}
                                </button>
                          )}
                            </div>
                          </div>
                      }
                                          </div>
                  </li>

                  {}
                  {navItems.slice(1).map((item) =>
                <li
                  key={item.to}
                  className="w-full">
                  
                      <NavLink
                    to={item.to}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                    `${
                    isActive ? activeClassName : inactiveClassName} block w-full text-center text-lg font-semibold`

                    }>
                    
                        {item.label}
                      </NavLink>
                    </li>
                )}
                </ul>
              </nav>
            </div>
          }
              </div>
    </div>);

};

export default Navbar;