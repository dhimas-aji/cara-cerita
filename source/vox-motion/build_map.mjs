import fs from 'fs';
import * as d3 from 'd3-geo';
import {line, curveCatmullRom} from 'd3-shape';
import * as topo from 'topojson-client';
const us = JSON.parse(fs.readFileSync('node_modules/us-atlas/states-10m.json'));
const world = JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-50m.json'));
const states = topo.feature(us, us.objects.states);
states.features = states.features.filter(f => !['02','15','72','60','66','69','78'].includes(f.id));
const nation = topo.merge(us, us.objects.states.geometries.filter(g=>!['02','15','72','60','66','69','78'].includes(g.id)));
const borders = topo.mesh(us, us.objects.states, (a,b)=>a!==b);
const countries = topo.feature(world, world.objects.countries);
const neighbors = {type:'FeatureCollection', features: countries.features.filter(f=>['Canada','Mexico','Cuba','Bahamas','Guatemala','Belize','Honduras','Haiti','Dominican Rep.','Jamaica'].includes(f.properties.name))};
const W=1920,H=1080;
const proj = d3.geoConicConformal().parallels([28,42]).rotate([84,0]);
// fit to eastern/gulf region
const box = {type:'MultiPoint', coordinates:[[-99,24],[-70,43],[-99,43],[-70,24]]};
proj.fitExtent([[140,90],[W-140,H-90]], box);
const path = d3.geoPath(proj);
const r = n=>Math.round(n*10)/10;
const sh = s => s ? s.replace(/(\d+\.\d+)/g, m=>r(+m)) : '';
const route = [[-74.14,40.68],[-74.02,40.55],[-73.75,40.25],[-74.0,39.3],[-74.6,38.2],[-75.1,36.6],[-75.15,35.15],[-76.6,33.9],[-78.6,32.3],[-80.0,30.4],[-80.05,28.3],[-79.95,26.4],[-80.1,25.2],[-81.0,24.35],[-82.6,24.25],[-84.4,25.6],[-86.4,27.4],[-88.6,28.45],[-91.0,28.55],[-93.2,29.05],[-94.65,29.3],[-94.85,29.5],[-95.02,29.72]];
const pts = route.map(p=>proj(p));
const routeD = line().curve(curveCatmullRom.alpha(0.5))(pts);
const out = {
  W,H,
  states: sh(path(states)), nation: sh(path(nation)), borders: sh(path(borders)),
  neighbors: sh(path(neighbors)),
  route: sh(routeD),
  newark: proj([-74.17,40.73]).map(r), houston: proj([-95.37,29.76]).map(r),
  // graticule for texture
  grat: sh(path(d3.geoGraticule().step([5,5])())),
};
fs.writeFileSync('map.json', JSON.stringify(out));
console.log(Object.fromEntries(Object.entries(out).map(([k,v])=>[k, typeof v==='string'?v.length:v])));
