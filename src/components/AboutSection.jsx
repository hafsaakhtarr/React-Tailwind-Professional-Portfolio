import { Briefcase,User, Code, List } from "lucide-react";
import * as React from "react";

export const AboutSection = () => {
    return <section id="about" className="py-24 px-4 relative">
        <div className="container mx-auto max-w-5xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                About <span className ="text-primary">Me</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                    <h3 className="text-2xl font-semibold"> A keen enthusiast of Cybersecurity workflows and Cloud development operations</h3>
                    <p className="text-muted-foreground">
                        I am a Data and Cloud Engineer with 2+ years of making cloud migrations more smooth and optimal, automating the boring stuff, 
               and turning data into insights in real-time. I’m all about building awesome data solutions on AWS and Azure.
                    </p>
                    <p className="text-muted-foreground">
                        I am passionate about creating easy to use, efficient and scalable solutions. I am constantly learning new 
                        technologies and improving my skills to stay up-to-date with the latest evolving softwares in the industry. I'm most proficient 
                        in Java, Python and SQL and have experience working with various cloud platforms such as AWS and Azure. Within the cloud domain, I am working on 
                        further enhancing my skills in Cloud security and resource optimization.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
                        <a href="#contact" className="cosmic-button">
                            Contact Me
                        </a>
                        <a href="/HafsaResume.pdf" className="px-6 py-2 rounded-full border-primary text-primary hover:bg-primary/10 transition-colors duration-300"target="_blank" >
                           View/Download Resume
                        </a>
                    </div>
                </div>
                <div className="grid grid-cols-1 gap-6">
                    <div className="gradient-border p-6 card-hover">
                        <div className="flex items-start gap-4">
                            <div className="p-3 rounded-full bg-primary/10">
                               <Code className="h-6 w-6 text-primary"/>
                             </div>
                                 <div className="text-left">
                                    <h4 className="font-semibold text-lg"> Cloud Workflows </h4>
                                     <p className="text-muted-foreground"> 
                                        Experienced in developing cloud-based systems/softwares on AWS and Azure. At Experian, I created a monitoring platform that automatically pulls data from multiple sources, 
                                        processes it in real-time, and routes incidents to the right teams cutting response time by 40%. 
                                        I'm comfortable setting up cloud infrastructure, building automated workflows, and ensuring everything runs smoothly at scale.
                                  </p>
                                 
                            </div>
                         </div>
                    </div>
                     <div className = "gradient-border p-6 card-hover">
                        <div className="flex items-start gap-4">
                            <div className="p-3 rounded-full bg-primary/10">
                            <User className="h-6 w-6 text-primary"/>
                            </div>
                            <div className="text-left">
                                <h4 className="font-semibold text-lg"> Network Security  </h4>
                                <p className="text-muted-foreground"> 
                                    I built security system features during my internship at King Abdullah University of Science and Technology, where I automated firewall rule management and created workflows for handling security 
                                    access requests. I also developed a privacy focused intrusion detection system that monitors network traffic locally and identifies 
                                    suspicious activity thus improving rare attack detection from 6% to 30% accuracy. I understand security fundamentals like access controls, 
                                    threat detection, and keeping data protected.

                            </p>
                            </div>
                            </div>
                    </div>
                      <div className = "gradient-border p-6 card-hover">
                        <div className="flex items-start gap-4">
                            <div className="p-3 rounded-full bg-primary/10">
                            <Briefcase className="h-6 w-6 text-primary"/>
                            </div>
                            <div className="text-left">
                                <h4 className="font-semibold text-lg"> Programming Proficiency </h4>
                                <p className="text-muted-foreground"> 
                                    <ul> 
                                   <li>Python - For ML projects, data processing, and backend microservices,used extensively for computer vision, federated learning, and automation scripts </li>
                                   <li>Java - Developed backend systems for real-time monitoring and alert management</li> 
                                   <li>SQL - Database querying and data analysis for monitoring systems and analytics pipelines</li> 
                                    <li>JavaScript/AngularJS - Frontend development for dashboards and real-time data visualizations</li>
                                    </ul>
                                </p>
                            </div>
                        </div>
                      </div>
                    </div>
                </div>
            </div>
    </section>;
};