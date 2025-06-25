import React from 'react';
import { RiMenuFoldFill } from 'react-icons/ri';
import { Link, NavLink } from 'react-router';
import { Button } from '@/components/ui/button';

const Navbar = () => {

  const drawer = (
    <>
      <div className="drawer">
        <input id="my-drawer" type="checkbox" className="drawer-toggle" />
        <div className="drawer-content">
          {/* Page content here */}
          <label htmlFor="my-drawer" className="btn  drawer-button">
            <RiMenuFoldFill />
          </label>
        </div>
        <div className="drawer-side">
          <label
            htmlFor="my-drawer"
            aria-label="close sidebar"
            className="drawer-overlay"
          ></label>
          <ul className="menu flex flex-col items-baseline gap-4 bg-[#714674] text-base-content min-h-full w-80 p-4">
            {/* Sidebar content here */}
           <Link to='/login' className='btn btn-outline bg-white text-blue-400 hover:text-white hover:bg-blue-400'>Login</Link>
      <Link to='/register' className='btn btn-outline bg-white text-blue-400 hover:text-white hover:bg-blue-400'>Sign Up</Link>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive
                  ? 'text-md font-bold text-orange-300'
                  : 'font-semibold text-white'
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/addBlog"
              className={({ isActive }) =>
                isActive
                  ? 'text-md font-bold text-orange-300'
                  : 'font-semibold text-white'
              }
            >
              Add-Blog
            </NavLink>
            <NavLink
              to="/allBlogs"
              className={({ isActive }) =>
                isActive
                  ? 'text-md font-bold text-orange-300'
                  : 'font-semibold text-white'
              }
            >
              All-Blogs
            </NavLink>
            <NavLink
              to="/featuredBlogs"
              className={({ isActive }) =>
                isActive
                  ? 'text-md font-bold text-orange-300'
                  : 'font-semibold text-white'
              }
            >
              featured-Blogs
            </NavLink>
            <NavLink
              to="/wishList"
              className={({ isActive }) =>
                isActive
                  ? 'text-md font-bold text-orange-300'
                  : 'font-semibold text-white'
              }
            >
              Wish-List
            </NavLink>
          </ul>
        </div>
      </div>
    </>
  );

  const nav = (
    <>
      <div className="flex items-center gap-4">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive
              ? 'text-md font-bold text-orange-300'
              : 'font-semibold text-white'
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/addBlog"
          className={({ isActive }) =>
            isActive
              ? 'text-md font-bold text-orange-300'
              : 'font-semibold text-white'
          }
        >
          AddBlog
        </NavLink>
        <NavLink
          to="/allBlogs"
          className={({ isActive }) =>
            isActive
              ? 'text-md font-bold text-orange-300'
              : 'font-semibold text-white'
          }
        >
          All-Blogs
        </NavLink>
        <NavLink
          to="/featuredBlogs"
          className={({ isActive }) =>
            isActive
              ? 'text-md font-bold text-orange-300'
              : 'font-semibold text-white'
          }
        >
          featured-Blogs
        </NavLink>
        <NavLink
          to="/wishList"
          className={({ isActive }) =>
            isActive
              ? 'text-md font-bold text-orange-300'
              : 'font-semibold text-white'
          }
        >
          Wish-List
        </NavLink>
        
          <Button className="flex flex-col items-center justify-center">More Details</Button>
        
      </div>
    </>
  );
  const navEnd = (
    <div className="flex gap-4">
      <Link to='/login' className='btn btn-outline bg-white text-blue-400 hover:text-white hover:bg-blue-400'>Login</Link>
      <Link to='/register' className='btn btn-outline bg-white text-blue-400 hover:text-white hover:bg-blue-400'>Sign Up</Link>
    </div>
  );
  return (
    <>
      <div className="navbar bg-[#6CAAEB] font-[sora] lg:px-20">
        <div className="navbar-start flex gap-2">
          <div className="md:hidden">{drawer}</div>
          <h3 className="font-extrabold text-xl font-[suse] text-orange-100">
            Tech-Hub
          </h3>
        </div>
        <div className="navbar-center hidden md:flex">{nav}</div>
        <div className="navbar-end hidden md:flex">{navEnd}</div>
      </div>
    </>
  );
};

export default Navbar;