"use client";

import React, { useEffect, useState } from "react";
import "../../styles/overview.css";
import {
  FaRupeeSign,
  FaClipboardList,
  FaBoxOpen,
  FaUser, 
} from "react-icons/fa";
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  Legend,
  ResponsiveContainer,
} from "recharts";
import ApiServices from "../../api/services/api/ApiServices";
import ApiEndpoint from "../../api/services/api/ApiEndpoint";
import { graphData } from "../../api/services/api/constant";
import { OverviewResponse } from "@/types/module";
import { CardItem } from "@/types/module";







const Page: React.FC = () => {
  const [totalSales, setTotalSales] = useState<number>(45000);
  const [totalOrders, setTotalOrders] = useState<number>(468);
  const [totalProducts, setTotalProducts] = useState<number>(200);
  const [totalCustomers, setTotalCustomers] = useState<number>(125);

  const fetchData = async () => {
    try {
      const token = localStorage.getItem("token");

      const headers = {
        "Content-Type": "application/json",
        authorization: `${token}`,
      };

      const response = await ApiServices.GetApiCall(
        ApiEndpoint.GetOverview,
        headers
      );

      const { totalSales, totalOrders, totalProducts, totalCustomers } =
        response;

      setTotalSales(totalSales);
      setTotalOrders(totalOrders);
      setTotalProducts(totalProducts);
      setTotalCustomers(totalCustomers);
    } catch (err) {
      console.log("Error in dashboard data");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const cards: CardItem[] = [
    {
      title: "Total Sales",
      value: totalSales,
      icon: <FaRupeeSign className="icon" />,
      percentage: "+4.75%",
      info: "from last month",
    },
    {
      title: "Total Orders",
      value: totalOrders,
      icon: <FaClipboardList className="icon" />,
      percentage: "+54.02%",
      info: "from last month",
    },
    {
      title: "Total Products",
      value: totalProducts,
      icon: <FaBoxOpen className="icon" />,
      percentage: "+12.30%",
      info: "from last month",
    },
    {
      title: "Total Customers",
      value: totalCustomers,
      icon: <FaUser className="icon" />,
      percentage: "+3.25%",
      info: "from last month",
    },
  ];

  return (
    <div className="dashboard-container">
      <div className="cards-container">
        {cards.map((card, index) => (
          <div
            className="card"
            key={index}
            onClick={card.onclick}
            style={{ cursor: card.onclick ? "pointer" : "default" }}
          >
            <div className="card-top">
              <div className="card-info">
                <p className="card-title">{card.title}</p>
                <h3 className="card-value">{card.value}</h3>
              </div>
              <div className="card-icon">{card.icon}</div>
            </div>
            <p className="card-footer">
              {card.percentage} <span>{card.info}</span>
            </p>
          </div>
        ))}
      </div>

      <div className="charts-container">
        <div className="chart">
          <h3>Sales Over Months</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={graphData}>
              <Line
                type="monotone"
                dataKey="sales"
                stroke="#8884d8"
                strokeWidth={2}
              />
              <CartesianGrid stroke="#ccc" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chart">
          <h3>Order Over Months</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={graphData} barCategoryGap={40}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="orders" fill="#3498db" barSize={20} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Page;
