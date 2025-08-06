import React from "react";
import FilterBar from "./components/FilterBar";
import AuctionTabs from "./components/AuctionTabs";
import CarList from "./components/CarList";
import Navbar from './components/Navbar/Navbar'
import AddCar from './components/AddCar/AddCar';
import { Route, Routes } from "react-router-dom";

const cars = [
  {
    id: 1,
    image:
      "../public/vite.svg",
    title: "2016 Volkswagen Polo Comfortline",
    fuelType: "Diesel",
    transmission: "Manual",
    kms: "95.9k",
    owner: "2nd Owner",
    regNo: "MH12",
    location: "Pune",
    extRating: 4,
    engRating: 4,
    fairValue: "408,000",
    currentBid: "322,000",
    remainingTime: "00:09:14",
  },
  {
    id: 2,
    image:
      "../public/vite.svg",
    title: "2013 Maruti Suzuki Wagon R 1.0 LXi",
    fuelType: "CNG",
    transmission: "Manual",
    kms: "153.3k",
    owner: "1st Owner",
    regNo: "MH12",
    location: "Pune",
    extRating: 3,
    engRating: 4,
    fairValue: "241,000",
    currentBid: "153,000",
    remainingTime: "00:09:14",
  },
  {
    id: 2,
    image:
      "../public/vite.svg",
    title: "2013 Maruti Suzuki Wagon R 1.0 LXi",
    fuelType: "CNG",
    transmission: "Manual",
    kms: "153.3k",
    owner: "1st Owner",
    regNo: "MH12",
    location: "Pune",
    extRating: 3,
    engRating: 4,
    fairValue: "241,000",
    currentBid: "153,000",
    remainingTime: "00:09:14",
  },
  {
    id: 2,
    image:
      "../public/vite.svg",
    title: "2013 Maruti Suzuki Wagon R 1.0 LXi",
    fuelType: "CNG",
    transmission: "Manual",
    kms: "153.3k",
    owner: "1st Owner",
    regNo: "MH12",
    location: "Pune",
    extRating: 3,
    engRating: 4,
    fairValue: "241,000",
    currentBid: "153,000",
    remainingTime: "00:09:14",
  },
  {
    id: 2,
    image:
      "../public/vite.svg",
    title: "2013 Maruti Suzuki Wagon R 1.0 LXi",
    fuelType: "CNG",
    transmission: "Manual",
    kms: "153.3k",
    owner: "1st Owner",
    regNo: "MH12",
    location: "Pune",
    extRating: 3,
    engRating: 4,
    fairValue: "241,000",
    currentBid: "153,000",
    remainingTime: "00:09:14",
  },
  {
    id: 2,
    image:
      "../public/vite.svg",
    title: "2013 Maruti Suzuki Wagon R 1.0 LXi",
    fuelType: "CNG",
    transmission: "Manual",
    kms: "153.3k",
    owner: "1st Owner",
    regNo: "MH12",
    location: "Pune",
    extRating: 3,
    engRating: 4,
    fairValue: "241,000",
    currentBid: "153,000",
    remainingTime: "00:09:14",
  },
  {
    id: 2,
    image:
      "../public/vite.svg",
    title: "2013 Maruti Suzuki Wagon R 1.0 LXi",
    fuelType: "CNG",
    transmission: "Manual",
    kms: "153.3k",
    owner: "1st Owner",
    regNo: "MH12",
    location: "Pune",
    extRating: 3,
    engRating: 4,
    fairValue: "241,000",
    currentBid: "153,000",
    remainingTime: "00:09:14",
  },
  {
    id: 2,
    image:
      "../public/vite.svg",
    title: "2013 Maruti Suzuki Wagon R 1.0 LXi",
    fuelType: "CNG",
    transmission: "Manual",
    kms: "153.3k",
    owner: "1st Owner",
    regNo: "MH12",
    location: "Pune",
    extRating: 3,
    engRating: 4,
    fairValue: "241,000",
    currentBid: "153,000",
    remainingTime: "00:09:14",
  },
  {
    id: 2,
    image:
      "../public/vite.svg",
    title: "2013 Maruti Suzuki Wagon R 1.0 LXi",
    fuelType: "CNG",
    transmission: "Manual",
    kms: "153.3k",
    owner: "1st Owner",
    regNo: "MH12",
    location: "Pune",
    extRating: 3,
    engRating: 4,
    fairValue: "241,000",
    currentBid: "153,000",
    remainingTime: "00:09:14",
  },
  {
    id: 2,
    image:
      "../public/vite.svg",
    title: "2013 Maruti Suzuki Wagon R 1.0 LXi",
    fuelType: "CNG",
    transmission: "Manual",
    kms: "153.3k",
    owner: "1st Owner",
    regNo: "MH12",
    location: "Pune",
    extRating: 3,
    engRating: 4,
    fairValue: "241,000",
    currentBid: "153,000",
    remainingTime: "00:09:14",
  },{
    id: 2,
    image:
      "../public/vite.svg",
    title: "2013 Maruti Suzuki Wagon R 1.0 LXi",
    fuelType: "CNG",
    transmission: "Manual",
    kms: "153.3k",
    owner: "1st Owner",
    regNo: "MH12",
    location: "Pune",
    extRating: 3,
    engRating: 4,
    fairValue: "241,000",
    currentBid: "153,000",
    remainingTime: "00:09:14",
  },
  {
    id: 2,
    image:
      "../public/vite.svg",
    title: "2013 Maruti Suzuki Wagon R 1.0 LXi",
    fuelType: "CNG",
    transmission: "Manual",
    kms: "153.3k",
    owner: "1st Owner",
    regNo: "MH12",
    location: "Pune",
    extRating: 3,
    engRating: 4,
    fairValue: "241,000",
    currentBid: "153,000",
    remainingTime: "00:09:14",
  },
];


// function App() {
//   return (
//     <div className="app">
//       <Navbar/>
//       <Routes>
//         <Route path="/carlist" element={ <CarList/> }/>
//       </Routes>      
//       <FilterBar />
//       <AuctionTabs />
//       <CarList cars={cars} />
//     </div>
//   );
// }

function App() {
  return (
    <div className="app">
      <Navbar />
      <Routes>
        <Route 
          path="/carlist" 
          element={
            <>
              <FilterBar />
              <AuctionTabs />
              <CarList cars={cars} />
            </>
          } 
        />
        <Route 
          path="/AddCar" 
          element={
            <>
              <AddCar />
            </>
          } 
        />
        <Route 
          path="/" 
          element={
            <>
              <FilterBar />
              <AuctionTabs />
              <CarList cars={cars} />
            </>
          } 
        />
        <Route 
          path="/" 
          element={
            <>
              <FilterBar />
              <AuctionTabs />
              <CarList cars={cars} />
            </>
          } 
        />
        {/* Other routes can go here */}
      </Routes>
    </div>
  );
}



export default App;
