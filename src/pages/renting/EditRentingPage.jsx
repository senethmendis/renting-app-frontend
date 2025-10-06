import React from "react";
import { useParams } from "react-router-dom";

const EditRentingPage = () => {
  const { id: rentingId } = useParams();
  console.log("Renting ID:", rentingId);
  return <div>EditRentingPage</div>;
};

export default EditRentingPage;
