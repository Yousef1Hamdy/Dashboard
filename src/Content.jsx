import Cart from "./Cart";
import CartAnnouncements from "./CartAnnouncements";
import CartTrending from "./CartTrending";
import logo from "./assets/react.svg";


const projects = [
  {
    title: "Super Cool project",
    description:
      "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Beatae quasi rerum repellat, quasi rerum repellat,tempora corporis eum.",
    icons: [
      { type: "regular", name: "star" },
      { type: "regular", name: "eye" },
      { type: "solid", name: "share-nodes" },
    ],
  },
  {
    title: "Super Cool project",
    description:
      "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Beatae quasi rerum repellat, quasi rerum repellat,tempora corporis eum.",
    icons: [
      { type: "regular", name: "star" },
      { type: "regular", name: "eye" },
      { type: "solid", name: "share-nodes" },
    ],
  },
  {
    title: "Super Cool project",
    description:
      "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Beatae quasi rerum repellat, quasi rerum repellat,tempora corporis eum.",
    icons: [
      { type: "regular", name: "star" },
      { type: "regular", name: "eye" },
      { type: "solid", name: "share-nodes" },
    ],
  },
  {
    title: "Super Cool project",
    description:
      "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Beatae quasi rerum repellat, quasi rerum repellat,tempora corporis eum.",
    icons: [
      { type: "regular", name: "star" },
      { type: "regular", name: "eye" },
      { type: "solid", name: "share-nodes" },
    ],
  },
  {
    title: "Super Cool project",
    description:
      "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Beatae quasi rerum repellat, quasi rerum repellat,tempora corporis eum.",
    icons: [
      { type: "regular", name: "star" },
      { type: "regular", name: "eye" },
      { type: "solid", name: "share-nodes" },
    ],
  },
  {
    title: "Super Cool project",
    description:
      "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Beatae quasi rerum repellat, quasi rerum repellat,tempora corporis eum.",
    icons: [
      { type: "regular", name: "star" },
      { type: "regular", name: "eye" },
      { type: "solid", name: "share-nodes" },
    ],
  },
];

const announcements = [
  {
    title: "Announcement 1",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus cumque, voluptatum, asperiores, incidunt.",
  },
  {
    title: "Announcement 2",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus cumque, voluptatum, asperiores, incidunt.",
  },
  {
    title: "Announcement 3",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus cumque, voluptatum, asperiores, incidunt.",
  },
];

const trending = [
  {
    img: logo,
    title: "react",
    description: "Lorem ipsum dolor",
  },
  {
    img: logo,
    title: "react",
    description: "Lorem ipsum dolor",
  },
  {
    img: logo,
    title: "react",
    description: "Lorem ipsum dolor",
  },
  {
    img: logo,
    title: "react",
    description: "Lorem ipsum dolor",
  },
];

export default function Content() {
  return (
    <div className="content">
      <div className="my-project">
        <h2>your Project</h2>
        {projects.map((project, i) => {
          return <Cart project={project} key={i} />;
        })}

        {/* <!-- <p>Description of my project.</p> --> */}
      </div>
      <div className="announcements">
        <h2>Announcements</h2>
        <div className="annCart">
          {announcements.map((announcement, i) => {
           return <CartAnnouncements announcement={announcement} key={i} />;
          })}
        </div>
        <h2>trending</h2>
        <div className="annCart">

            {trending.map((el , i)=>{
             return   <CartTrending trending={el} key={i} />
            })}

        </div>
      </div>
    </div>
  );
}
