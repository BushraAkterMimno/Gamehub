import React, { useEffect, useState, Suspense } from "react";
import Trending from "./Trending";

const TrendingApp = () => {
  const [TrendingData, setTrendingData] = useState([]);

  useEffect(() => {
    fetch("/TrendingApps.json")
      .then((res) => res.json())
      .then((data) => setTrendingData(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      <Suspense fallback={<div>Loading...</div>}>
        <Trending data={TrendingData} />
      </Suspense>
    </div>
  );
};

export default TrendingApp;