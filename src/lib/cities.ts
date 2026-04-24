export type City = {
  slug: string;
  name: string;
  province: string;
  neighborhoods: string[];
  description: string;
};

export const cities: City[] = [
  {
    slug: "oakville",
    name: "Oakville",
    province: "ON",
    neighborhoods: ["Glen Abbey", "Bronte Village", "River Oaks", "Morrison", "West Oak Trails", "Glenorchy", "Sixteen Hollow", "Kerr Village", "Joshua Creek", "Uptown Core", "Old Oakville"],
    description: "From Glen Abbey estates to Old Oakville heritage homes, we deliver white-glove cleaning to Oakville's most distinguished residences.",
  },
  {
    slug: "vaughan",
    name: "Vaughan",
    province: "ON",
    neighborhoods: ["Woodbridge", "Maple", "Concord", "Kleinburg", "Thornhill", "Patterson", "Vellore Village", "Elder Mills"],
    description: "Premier cleaning for Vaughan's luxury communities — from Kleinburg estates to Vellore Village residences.",
  },
  {
    slug: "mississauga",
    name: "Mississauga",
    province: "ON",
    neighborhoods: ["Port Credit", "Lakeview", "Erin Mills", "Streetsville", "Clarkson", "Meadowvale", "Cooksville", "Malton"],
    description: "Bespoke cleaning services for Mississauga's finest homes and executive spaces, from Port Credit to Erin Mills.",
  },
  {
    slug: "markham",
    name: "Markham",
    province: "ON",
    neighborhoods: ["Unionville", "Thornhill", "Cachet", "Angus Glen", "Cathedral", "Berczy Village", "Cornell", "Wismer"],
    description: "Meticulous cleaning for Markham's premium communities — Unionville estates, Angus Glen homes, and beyond.",
  },
  {
    slug: "richmond-hill",
    name: "Richmond Hill",
    province: "ON",
    neighborhoods: ["Oak Ridges", "Jefferson", "Bayview Hill", "Richvale", "Mill Pond", "Langstaff", "Elgin Mills", "Rouge Woods"],
    description: "White-glove service for Richmond Hill's most prestigious addresses, from Bayview Hill to Oak Ridges.",
  },
  {
    slug: "brampton",
    name: "Brampton",
    province: "ON",
    neighborhoods: ["Castlemore", "Heart Lake", "Springdale", "Sandringham", "Bramalea", "Fletcher's Meadow", "Credit Valley"],
    description: "Luxury cleaning services tailored for Brampton's premier neighbourhoods and high-end residences.",
  },
  {
    slug: "ajax",
    name: "Ajax",
    province: "ON",
    neighborhoods: ["Pickering Village", "Northwest Ajax", "Central Ajax", "South Ajax", "Westney Heights", "Lakeside"],
    description: "Professional, discreet cleaning services for Ajax's finest homes and luxury properties.",
  },
  {
    slug: "pickering",
    name: "Pickering",
    province: "ON",
    neighborhoods: ["Dunbarton", "Liverpool", "Rougemount", "Woodlands", "Bay Ridges", "Rosebank", "Duffin Heights"],
    description: "Bespoke cleaning for Pickering's most distinguished properties — from lakefront estates to Duffin Heights.",
  },
  {
    slug: "milton",
    name: "Milton",
    province: "ON",
    neighborhoods: ["Old Milton", "Beaty", "Clarke", "Dempsey", "Scott", "Willmott", "Harrison", "Timberlea", "Bronte Meadows"],
    description: "Premier cleaning services for Milton's growing luxury communities and executive residences.",
  },
];

export function getCityBySlug(slug: string): City | undefined {
  return cities.find(c => c.slug === slug);
}
