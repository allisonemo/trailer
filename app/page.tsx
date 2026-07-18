"use client";

import { useState } from "react";
import GoogleMap from "./src/components/GoogleMap";
import handleSearch from "./src/components/ZipCodeForm";

export default function Home() {
  const [zipcode, setZipcode] = useState("");

  return (
    <main style={{ padding: "2rem" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "0.75rem",
          marginBottom: "1rem",
          position: "relative",
          zIndex: 10,
        }}
      >
        <h1 style={{ margin: 0 }}>Enter your zipcode:</h1>
        <input
          type="text"
          placeholder="Zipcode"
          value={zipcode}
          onChange={(e) => setZipcode(e.target.value)}
          style={{ padding: "0.5rem", width: "140px" }}
        />
        <button
          type="button"
          onClick={() => handleSearch(zipcode)}
          style={{
            padding: "0.6rem 1rem",
            cursor: "pointer",
            border: "1px solid #a3b18a",
            borderRadius: "25px",
            backgroundColor: "#a3b18a",
            color: "white",
            fontWeight: 600,
            boxShadow: "0 2px 6px rgba(0,0,0,0.12)",
          }}
        >
          Search
        </button>
      </div>
      <GoogleMap />
    </main>
  );
}

//user enters zipcode
//app converts zipcode to lat/lng
//fetch nearby trails
//show results on map