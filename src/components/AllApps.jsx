import React, { useEffect, useState, Suspense } from "react";
import Popular from "./Popular";

const PopularApp = () => {
  const [popularData, setPopularData] = useState([]);

  useEffect(() => {
    fetch("/PopularApps.json")
      .then((res) => res.json())
      .then((data) => setPopularData(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      <Suspense fallback={<div>Loading...</div>}>
        <Popular data={popularData} />
      </Suspense>
    </div>
  );
};

export default PopularApp;