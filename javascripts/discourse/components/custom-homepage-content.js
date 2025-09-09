import Component from "@glimmer/component";
import { inject as service } from "@ember/service";
import { defaultHomepage } from "discourse/lib/utilities";

export default class CustomHomepageContent extends Component {
  @service router;
  @service currentUser;

  get shouldDisplay() {
    const { currentRouteName } = this.router;
    return (
      currentRouteName === `discovery.${defaultHomepage()}` &&
      this.currentUser === null
    );
  }

  get offerings() {
    return [
      {
        icon: "theme_uploads.home-what--changemaker",
        title: "Changemaker Toolkit",
        description: "Everything you need to make a positive impact on the planet.",
      },
      {
        icon: "theme_uploads.home-what--community",
        title: "Community<br />Space",
        description: "Be part of a like-minded community where you can share ideas and be inspired.",
      },
      {
        icon: "theme_uploads.home-what--events",
        title: "Events and Opportunities",
        description: "Access exclusive workshops, festivals and opportunities from accross the UK.",
      },
      {
        icon: "theme_uploads.home-what--campaigning",
        title: "Campaigning Basics",
        description: "Don't know where to start? We've got your back!",
      }
    ];
  }

  get changemakerStories() {
    return [
      {
        title:
          "Olivia organises a clothes swap at school to fight fast fashion.",
        imgSrc: "theme_uploads.home-change--olivia",
        link: "https://www.another-way.org.uk/news/big-give-school-fundraisers/",
      },
      {
        title:
          "Marley delivers an Our Ocean workshop at their local primary school.",
        imgSrc: "theme_uploads.home-change--marley",
        link: "https://www.another-way.org.uk/news/power-of-10-users-in-action/",
      },
      {
        title:
          "Trinity school organises a Power of 10 week to raise awareness about key issues and engage students in action.",
        imgSrc: "theme_uploads.home-change--trinity",
        link: "https://www.another-way.org.uk/news/trinity-school-power-of-10-week",
      },
    ];
  }

  get associateOpportunities() {
    return [  
      {
        title: "Teachers",
        imgSrc: "theme_uploads.home-who--teachers",
        description:
          "Inspire your students with our curriculum-themed lesson plans created by young people and access our Teacher's Lounge to network with other passionate educators.",
      },
      {
        title: "Parents",
        imgSrc: "theme_uploads.home-who--parents",
        description:
          "Learn about what Power of 10 is, and how you can support your children to become resilient young changemakers.",
      },
      {
        title: "Partners",
        imgSrc: "theme_uploads.home-who--partners",
        description:
          "We're stronger together! Let's collaborate and share our audiences. Learn how you can use Power of 10 to access our community of young voices.",
      },
    ];
  }
}
