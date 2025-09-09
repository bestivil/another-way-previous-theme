import Component from "@glimmer/component";
import { inject as service } from "@ember/service";
import { defaultHomepage } from "discourse/lib/utilities";

export default class CustomHomepageContentLoggedIn extends Component {
  @service router;
  @service currentUser;

  get shouldDisplay() {
    const { currentRouteName } = this.router;
    return currentRouteName === `discovery.${defaultHomepage()}` && this.currentUser !== null;
  }

  get categories() {
    return [
      {
        icon: "theme_uploads.home-category--community-space",
        link: "/c/community",
        title: "Community Space"
      },
      {
        icon: "theme_uploads.home-category--changemaker-toolkit",
        link: "/c/toolkit",
        title: "Changemaker Toolkit"
      },
      {
        icon: "theme_uploads.home-category--news-updates",
        link: "/c/welcome/4",
        title: "Welcome Centre"
      },
      {
        icon: "theme_uploads.home-category--events-opportunities",
        link: "/c/events-and-opportunities/40",
        title: "Events &amp; Opportunities"
      }
    ];
  }

  get blog() {
    return [
      {
        title: "Amy's Story",
        image: "theme_uploads.home-change--olivia",
        excerpt:  "Met our founder and find out about why she started power of 10",
        link: "https://powerof10.another-way.org.uk/t/the-power-of-10-film-launch/632"
      },
      {
        title: "Amy's Diary",
        image: "theme_uploads.home-change--marley",
        excerpt: "Regular updates from our founder",
        link: "https://powerof10.another-way.org.uk/t/amys-diary/891?u=anotherway"
      },
      {
        title: "Amy's Top Tips",
        image: "theme_uploads.home-change--trinity",
        excerpt: "Getting started with the platform",
        link: "https://powerof10.another-way.org.uk/t/amys-top-tips/892?u=anotherway"
      },
    ]
  }
}
