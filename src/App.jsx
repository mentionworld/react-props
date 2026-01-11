import Card from './components/Card'

function App() {
	const jobOpenings = [
  {
    companyLogo: "https://cdn2.hubspot.net/hubfs/53/image8-2.jpg",
    companyName: "Google",
    postDate: "2 days ago",
    role: "Frontend Developer",
    jobType: "Full Time",
    pay: "$120/hr",
    location: "Bangalore, India"
  },
  {
    companyLogo: "https://1000logos.net/wp-content/uploads/2016/10/Amazon-logo-meaning.jpg",
    companyName: "Amazon",
    postDate: "5 days ago",
    role: "Backend Developer",
    jobType: "Full Time",
    pay: "$110/hr",
    location: "Hyderabad, India"
  },
  {
    companyLogo: "https://1000logos.net/wp-content/uploads/2016/10/Apple-Logo.png",
    companyName: "Apple",
    postDate: "1 day ago",
    role: "iOS Developer",
    jobType: "Full Time",
    pay: "$150/hr",
    location: "Cupertino, USA"
  },
  {
    companyLogo: "https://cdn.pixabay.com/photo/2021/12/14/22/29/meta-6871457_1280.png",
    companyName: "Meta",
    postDate: "3 days ago",
    role: "React Developer",
    jobType: "Full Time",
    pay: "$140/hr",
    location: "London, UK"
  },
  {
    companyLogo: "https://images.ctfassets.net/4cd45et68cgf/Rx83JoRDMkYNlMC9MKzcB/2b14d5a59fc3937afd3f03191e19502d/Netflix-Symbol.png?w=700&h=456",
    companyName: "Netflix",
    postDate: "4 days ago",
    role: "Full Stack Developer",
    jobType: "Contract",
    pay: "$200/hr",
    location: "Los Gatos, USA"
  },
  {
    companyLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDiQXGMUd-boRykgZmJXW-MG1JD2x8GHwIyw&s",
    companyName: "Microsoft",
    postDate: "6 days ago",
    role: "Cloud Engineer",
    jobType: "Full Time",
    pay: "$130/hr",
    location: "Redmond, USA"
  },
  {
    companyLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtR3neyop9Cpm0RBJU4pRFAXIpYAk6qqf2OA&s",
    companyName: "Tesla",
    postDate: "2 days ago",
    role: "Software Engineer",
    jobType: "Full Time",
    pay: "$145/hr",
    location: "Austin, USA"
  },
  {
    companyLogo: "https://cdn.mos.cms.futurecdn.net/tQxVwcJSowYD7xwWDYidd9.jpg",
    companyName: "Uber",
    postDate: "7 days ago",
    role: "Backend Engineer",
    jobType: "Full Time",
    pay: "$125/hr",
    location: "Pune, India"
  },
  {
    companyLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSicMDzk5BVKCMaspR4wow1fC8Kt9fDI-ACBg&s",
    companyName: "Airbnb",
    postDate: "1 day ago",
    role: "Frontend Engineer",
    jobType: "Remote",
    pay: "$160/hr",
    location: "Remote"
  },
  {
    companyLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQs3qSNtPPDG1v7-qv8NXSqYAdD1B9zOHFMDw&s",
    companyName: "Salesforce",
    postDate: "5 days ago",
    role: "Platform Developer",
    jobType: "Full Time",
    pay: "$135/hr",
    location: "San Francisco, USA"
  },
  {
    companyLogo: "https://images.seeklogo.com/logo-png/10/2/oracle-logo-png_seeklogo-103833.png",
    companyName: "Oracle",
    postDate: "3 days ago",
    role: "Java Developer",
    jobType: "Full Time",
    pay: "$115/hr",
    location: "Bangalore, India"
  },
  {
    companyLogo: "https://substackcdn.com/image/fetch/$s_!aFzv!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fa27a43b7-f1ec-4586-9898-5f43c9b7cdbf_1000x1000.jpeg",
    companyName: "IBM",
    postDate: "8 days ago",
    role: "DevOps Engineer",
    jobType: "Full Time",
    pay: "$105/hr",
    location: "Chennai, India"
  },
  {
    companyLogo: "https://static.cdnlogo.com/logos/a/90/adobe.png",
    companyName: "Adobe",
    postDate: "4 days ago",
    role: "UI Engineer",
    jobType: "Full Time",
    pay: "$140/hr",
    location: "Noida, India"
  },
  {
    companyLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIqApwkt371TZvU89_wrA3nIIJxUqbrcgTUA&s",
    companyName: "Intel",
    postDate: "6 days ago",
    role: "Embedded Software Engineer",
    jobType: "Full Time",
    pay: "$125/hr",
    location: "Santa Clara, USA"
  },
  {
    companyLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlUlsZ4o4t-LmXuUQZ4pTDGtfHgQ6mV4xPIA&s",
    companyName: "NVIDIA",
    postDate: "2 days ago",
    role: "GPU Software Engineer",
    jobType: "Full Time",
    pay: "$180/hr",
    location: "Santa Clara, USA"
  },
  {
    companyLogo: "https://freepngimg.com/save/13625-paypal-logo-transparent-png/1817x1266",
    companyName: "PayPal",
    postDate: "9 days ago",
    role: "Backend Engineer",
    jobType: "Full Time",
    pay: "$120/hr",
    location: "Chennai, India"
  },
  {
    companyLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAZGzTL011iyJZUnzy9T278kjLQmk9W0DMug&s",
    companyName: "Spotify",
    postDate: "1 day ago",
    role: "Web Developer",
    jobType: "Remote",
    pay: "$150/hr",
    location: "Remote"
  },
  {
    companyLogo: "https://cdn.prod.website-files.com/659a9ef71c962485037fcc8f/669a6179e705d21b94d49949_samsung%20logo%20black.png",
    companyName: "Samsung",
    postDate: "7 days ago",
    role: "Android Developer",
    jobType: "Full Time",
    pay: "$110/hr",
    location: "Seoul, South Korea"
  },
  {
    companyLogo: "https://static.vecteezy.com/system/resources/previews/020/190/476/non_2x/infosys-logo-infosys-icon-free-free-vector.jpg",
    companyName: "Infosys",
    postDate: "5 days ago",
    role: "Software Engineer",
    jobType: "Full Time",
    pay: "$90/hr",
    location: "Mumbai, India"
  },
  {
    companyLogo: "https://blinkx.in/stories/tcs-stock-plummets-after-disappointing-q2-results-fail-to-meet-market-expectations/assets/4.png",
    companyName: "TCS",
    postDate: "10 days ago",
    role: "Frontend Developer",
    jobType: "Full Time",
    pay: "$85/hr",
    location: "Pune, India"
  }
];

	return (
		<>
			<div className='container-heading'>Recent Job Opening</div>
			<div className="app-container">
				{jobOpenings.map((elem, index) => (
					<Card
					key={index}
					companyLogo={elem.companyLogo}
					companyName={elem.companyName}
					postDate={elem.postDate}
					role={elem.role}
					jobType={elem.jobType}
					pay={elem.pay}
					location={elem.location}
					/>
				))}
			</div>
		</>
	)
}

export default App
