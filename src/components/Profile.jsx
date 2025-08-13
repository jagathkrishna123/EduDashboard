import React from 'react'
import ProfileHeader from './ProfileHeader'
import "../styles/profile.css"
import image from '../assets/image.png';
import { BiBuilding, BiLogoAndroid, BiLogoHtml5 } from 'react-icons/bi';

const course = [
    {
        title: 'HTML CSS',
        duration: '3 Hour',
        icon : <BiLogoHtml5/>
    },
    {
        title: 'Javascript',
        duration: '2 Hour',
        icon : <BiLogoAndroid/>,
    },
    {
        title: 'React Js',
        duration: '2.5 Hour',
        icon : <BiBuilding/>
    },
];
const Profile = () => {
  return (
    <div className="profile">
      <ProfileHeader/>
      <div className="user--profile">
        <div className="user--detail">
          <img src={image} alt="" />
          <h3 className="username">John Doe</h3>
          <span className="profession">Teacher</span>
        </div>
        <div className="user-courses">
          {course.map((course) => (
            <div className="course">
              <div className="course--detail">
                <div className="course--cover">{course.icon}</div>
                <div className="course-name">
                  <h5 className="title">{course.title}</h5>
                  <span className="duration">{course.duration}</span>
                </div>
              </div>
              <div className="action">:</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Profile