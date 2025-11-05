import React,{ useState} from 'react'
import {Route, Routes } from 'react-router-dom';
import Student from './Student';
import Student1 from './Student';
import Student3 from './Student3';
import StudentProfile from './studentprofile';
import { BrowserRouter } from 'react-router-dom';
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