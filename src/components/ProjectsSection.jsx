import { ExternalLink, Github } from "lucide-react";
import React from "react";
import { ArrowRight } from "lucide-react";

const projects =[
    {
        id: 1,
        title:"Federated IDS Project",
        description:"This project implements a federated learning approach for network intrusion detection using the UNSW-NB15 dataset. The system uses a CNN-based model to classify network attacks while preserving data privacy through federated learning.",
        img:"../projects/Federated_IDS.png",
        tags:["Python","CNN","SMOTE","Federated Learning"],
        githubUrl:"https://github.com/hafsaakhtarr/Federated-CNN-based-Intrusion-Detection-System-"
    },
     {
        id: 2,
        title:"Blood Glucose Prediction",
        description:"An important part of type 1 diabetes management is working out how blood glucose levels are going to change in the future. Algorithms of varying levels of complexity have been developed that perform this prediction but the messy nature of health data and the numerous unmeasured factors mean there is a limit to how effective they can be. This competition aims to build on this work by challenging people to predict future blood glucose on a newly collected dataset.",
        img:"../projects/Blood_Glucose.png",
        tags:["Python","Feature Pruning","Data Analytics","Feature Optimization","Modeling"],
        githubUrl:"https://github.com/mansoor181/brist1d"
    },
];

export const ProjectsSection = () => {
    return <section id="projects" className="py-24 px-4 relative">
        <div className="container mx-auto max-w-5xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center"> 
                Featured <span> Projects </span></h2>
            
            <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto "> 
                These are some of the recent projects I have worked on. Each project represents an area of interest I want to further 
                explore in the field of computer science. 
            </p>

            <div className="grid grid-cold-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project, key) => (
                    <div key={key} className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover">
                        <div className="h-48 overflow-hidden">
                            <img src={project.img} alt={project.title} 
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"/>
                        </div>
                        <div className="p-6">
                            <div className="flex flex-wrap gap-2 mb-4">
                                {project.tags.map((tag) => (
                                   <span className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground">
                                    {tag}
                                   </span>
                                   ))}
                            </div>
                        

                        <h3 className="text=xl font-semibold mb-1">{project.title}</h3>
                        <p className="text-muted-foreground text-sm mb-4">
                            {project.description}
                        </p>
                        <div className="flext justify-between items-center">
                            <div className="flex space-x-3">
                                <a href={project.demoUrl} target="-blank" className="text-foreground/80 hover:text-primary transition-colors duration-300">
                                <ExternalLink size={20} /></a>
                                <a href={project.githubUrl} target="_blank" className="text-foreground/80 hover:text-primary transition-colors duration-300">
                                <Github size={20} /></a>
                            </div>
                        </div>
                        </div>
                    </div>
                ))}
                <div className="text-center mt-10">
                    <a className="cosmic-button w-fit flex items-center mx-auto gap-2" 
                    target="_blank" 
                    href="https://github.com/hafsaakhtarr">
                        Check out My GitHub <ArrowRight sixe={16} />
                    </a>

                </div>
            </div>
        </div>
    </section>
}