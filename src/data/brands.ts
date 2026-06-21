import camryV6 from "@/assets/car-toyota-camry-v6.jpg";
import corolla from "@/assets/car-toyota-corolla.jpg";
import avalon from "@/assets/car-toyota-avalon.jpg";
import landCruiser300 from "@/assets/car-toyota-land-cruiser-300.jpg";
import altima from "@/assets/car-nissan-altima.jpg";
import maxima from "@/assets/car-nissan-maxima.jpg";
import sunny from "@/assets/car-nissan-sunny.jpg";
import patrol from "@/assets/car-nissan-patrol.jpg";
import bmw3Series from "@/assets/car-bmw-3-series.jpg";
import bmw5Series from "@/assets/car-bmw-5-series.jpg";
import bmw7Series from "@/assets/car-bmw-7-series.jpg";
import bmwM5Competition from "@/assets/car-bmw-m5-competition.jpg";
import chargerSxt from "@/assets/car-dodge-charger-sxt.jpg";
import chargerRt from "@/assets/car-dodge-charger-rt.jpg";
import chargerHellcat from "@/assets/car-dodge-charger-hellcat.jpg";
import challenger from "@/assets/car-dodge-challenger.jpg";
import wranglerJl from "@/assets/car-jeep-wrangler-jl.jpg";
import gladiator from "@/assets/car-jeep-gladiator.jpg";
import wrangler3Door from "@/assets/car-jeep-wrangler-3-door.jpg";
import grandCherokee from "@/assets/car-jeep-grand-cherokee.jpg";
import broncoWildtrak from "@/assets/car-ford-bronco-wildtrak.jpg";
import f150Raptor from "@/assets/car-ford-f150-raptor.jpg";
import everest from "@/assets/car-ford-everest.jpg";
import mustang from "@/assets/car-ford-mustang.jpg";
import jimny3Door from "@/assets/car-suzuki-jimny-3-door.jpg";
import jimny5Door from "@/assets/car-suzuki-jimny-5-door.jpg";
import jimnyGlx from "@/assets/car-suzuki-jimny-glx.jpg";
import g63Amg from "@/assets/car-mercedes-g63-amg.jpg";
import sClass from "@/assets/car-mercedes-s-class.jpg";
import gleCoupe from "@/assets/car-mercedes-gle-coupe.jpg";
import cClass from "@/assets/car-mercedes-c-class.jpg";
import vogue from "@/assets/car-rangerover-vogue.jpg";
import rangeRoverSport from "@/assets/car-rangerover-sport.jpg";
import velar from "@/assets/car-rangerover-velar.jpg";
import defender110 from "@/assets/car-rangerover-defender-110.jpg";
import lx600 from "@/assets/car-lexus-lx600.jpg";
import ls500 from "@/assets/car-lexus-ls500.jpg";
import rx350 from "@/assets/car-lexus-rx350.jpg";
import is350 from "@/assets/car-lexus-is350.jpg";
import golfGti from "@/assets/car-hatchback-volkswagen-golf-gti.jpg";
import miniCooperS from "@/assets/car-hatchback-mini-cooper-s.jpg";
import audiA3Sportback from "@/assets/car-hatchback-audi-a3-sportback.jpg";
import mazda3 from "@/assets/car-hatchback-mazda-3.jpg";

export interface BrandModel {
  name: string;
  desc: string;
  img: string;
}

export interface Brand {
  id: string;
  name: string;
  category: string;
  models: BrandModel[];
}

export const BRANDS: Record<string, Brand> = {
  toyota: {
    id: "toyota",
    name: "Toyota",
    category: "Sedans",
    models: [
      { name: "Camry V6", desc: "Premium sedan performance.", img: camryV6 },
      { name: "Corolla", desc: "Reliable and efficient.", img: corolla },
      { name: "Avalon", desc: "Luxury full-size sedan.", img: avalon },
      { name: "Land Cruiser 300", desc: "Big segment luxury SUV.", img: landCruiser300 },
    ],
  },
  nissan: {
    id: "nissan",
    name: "Nissan",
    category: "Sedans",
    models: [
      { name: "Altima", desc: "Refined daily executive sedan.", img: altima },
      { name: "Maxima", desc: "Sport-tuned premium sedan.", img: maxima },
      { name: "Sunny", desc: "Efficient compact sedan.", img: sunny },
      { name: "Patrol", desc: "Flagship full-size SUV.", img: patrol },
    ],
  },
  bmw: {
    id: "bmw",
    name: "BMW",
    category: "Sedans",
    models: [
      { name: "3 Series", desc: "The benchmark sport sedan.", img: bmw3Series },
      { name: "5 Series", desc: "Executive luxury sedan.", img: bmw5Series },
      { name: "7 Series", desc: "Flagship luxury experience.", img: bmw7Series },
      { name: "M5 Competition", desc: "High-performance super sedan.", img: bmwM5Competition },
    ],
  },
  dodge: {
    id: "dodge",
    name: "Dodge",
    category: "Sedans",
    models: [
      { name: "Charger SXT", desc: "Iconic American muscle sedan.", img: chargerSxt },
      { name: "Charger R/T", desc: "V8 HEMI powered presence.", img: chargerRt },
      { name: "Charger Hellcat", desc: "Supercharged 717 HP beast.", img: chargerHellcat },
      { name: "Challenger", desc: "Classic muscle coupe.", img: challenger },
    ],
  },
  jeep: {
    id: "jeep",
    name: "Jeep Wrangler",
    category: "4×4 / Off-Road",
    models: [
      { name: "Wrangler JL", desc: "Ultimate off-road icon.", img: wranglerJl },
      { name: "Gladiator", desc: "Off-road capable truck.", img: gladiator },
      { name: "Wrangler 3-Door", desc: "Classic short wheelbase.", img: wrangler3Door },
      { name: "Grand Cherokee", desc: "Luxury off-road SUV.", img: grandCherokee },
    ],
  },
  ford: {
    id: "ford",
    name: "Ford",
    category: "4×4 / Off-Road",
    models: [
      { name: "Bronco Wildtrak", desc: "Desert specialist.", img: broncoWildtrak },
      { name: "F-150 Raptor", desc: "Ultimate performance truck.", img: f150Raptor },
      { name: "Everest", desc: "Family adventure SUV.", img: everest },
      { name: "Mustang", desc: "Iconic American muscle car.", img: mustang },
    ],
  },
  suzuki: {
    id: "suzuki",
    name: "Suzuki Jimny",
    category: "4×4 / Off-Road",
    models: [
      { name: "Jimny 3-Door", desc: "Compact off-road legend.", img: jimny3Door },
      { name: "Jimny 5-Door", desc: "Family-friendly off-roader.", img: jimny5Door },
      { name: "Jimny GLX", desc: "Top-trim equipped Jimny.", img: jimnyGlx },
    ],
  },
  mercedes: {
    id: "mercedes",
    name: "Mercedes G-Wagon",
    category: "Luxury & Specialty",
    models: [
      { name: "G63 AMG", desc: "The legendary G-Wagon.", img: g63Amg },
      { name: "S-Class", desc: "The pinnacle of luxury.", img: sClass },
      { name: "GLE Coupe", desc: "Sporty luxury SUV.", img: gleCoupe },
      { name: "C-Class", desc: "Elegant compact luxury.", img: cClass },
    ],
  },
  rangerover: {
    id: "rangerover",
    name: "Range Rover",
    category: "Luxury & Specialty",
    models: [
      { name: "Vogue", desc: "Flagship luxury presence.", img: vogue },
      { name: "Sport", desc: "Dynamic luxury SUV.", img: rangeRoverSport },
      { name: "Velar", desc: "Avant-garde design.", img: velar },
      { name: "Defender 110", desc: "Modern off-road legend.", img: defender110 },
    ],
  },
  lexus: {
    id: "lexus",
    name: "Lexus",
    category: "Luxury & Specialty",
    models: [
      { name: "LX600", desc: "The king of luxury SUVs.", img: lx600 },
      { name: "LS500", desc: "Flagship luxury sedan.", img: ls500 },
      { name: "RX350", desc: "Premium crossover.", img: rx350 },
      { name: "IS350", desc: "Sporty luxury sedan.", img: is350 },
    ],
  },
  hatchback: {
    id: "hatchback",
    name: "Premium Hatchbacks",
    category: "Hatchbacks",
    models: [
      { name: "Volkswagen Golf GTI", desc: "Iconic hot hatch.", img: golfGti },
      { name: "Mini Cooper S", desc: "Premium compact icon.", img: miniCooperS },
      { name: "Audi A3 Sportback", desc: "Refined premium hatch.", img: audiA3Sportback },
      { name: "Mazda 3", desc: "Stylish efficient hatch.", img: mazda3 },
    ],
  },
};

export const CAR_CATEGORIES = [
  {
    title: "Sedans",
    description: "Toyota, Nissan, BMW & Dodge — refined daily drivers and executive sedans.",
    brands: ["toyota", "nissan", "bmw", "dodge"],
  },
  {
    title: "4×4 / Off-Road",
    description: "Jeep Wrangler, Ford Bronco & Suzuki Jimny — built for the dunes.",
    brands: ["jeep", "ford", "suzuki"],
  },
  {
    title: "Luxury & Specialty",
    description: "Mercedes G-Wagon, Range Rover Vogue & Lexus — flagship presence.",
    brands: ["mercedes", "rangerover", "lexus"],
  },
  {
    title: "Hatchbacks",
    description: "Premium compact hatchbacks — efficient, agile, city-ready.",
    brands: ["hatchback"],
  },
];
