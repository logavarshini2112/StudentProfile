import React, {useState} from 'react'
import {Route, Routes } from 'react-router-dom';
import Student from './Student'
import Student1 from './student1'
import Student3 from './student3'
import StudentProfile from './studentprofile';

export default function App(){

  return (
      <>
      <Routes>
          <Route path='/StudentProfile'element ={<StudentProfile/>}></Route>
                <Route path='/student'element ={<Student/>}></Route>
                 <Route path='/student1' element ={<Student1/>}></Route>
                 <Route path='/student3'element ={<Student3/>}></Route>
      </Routes>
      </>
  )
}