import React from 'react'
import '../styles/teacherList.css';
import image5 from '../assets/image5.jpg';
import image1 from '../assets/image1.jpg';
import image2 from '../assets/image2.jpg';
import image3 from '../assets/image3.jpg';
const teachers = [
  {
    image: image5,
    name: 'Prof. John doe',
    duration: '20 hours lesson',
    cost: '100',
  },
  {
    image: image1,
    name: 'Prof. Paul',
    duration: '20 hours lesson',
    cost: '100',
  },
  {
    image: image2,
    name: 'Prof. Emmy',
    duration: '20 hours lesson',
    cost: '100',
  },
  {
    image: image3,
    name: 'Prof. Fred',
    duration: '20 hours lesson',
    cost: '100',
  },
];
const TeacherList = () => {
  return (
    <div className="teacher--list">
        <div className="list--header">
          <h2>Teacher</h2>
            <select>
              <option value="english">English</option>
              <option value="hindi">Hindi</option>
            </select>
        </div>
        <div className="list--container">
          {teachers.map((teacher) => (
            <div className="list">
              <div className="teacher--detail">
                <img src={teacher.image} alt={teacher.name} />
                <h2>{teacher.name}</h2>
              </div>
              <span>{teacher.duration}</span>
              <span>${teacher.cost}/hr</span>
              <span className="teacher--todo">:</span>
            </div>
          ))}
        </div>
    </div>
  )
}

export default TeacherList