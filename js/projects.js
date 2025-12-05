// 单个项目卡片组件
class Project {
  constructor(data) {
    this.data = data;
    this.element = document.createElement('div'); //创建一个div作为项目卡片的容器
    this.element.className = 'project-card'; //给容器添加CSS类名
  }

  render() {
    // 生成项目卡片的HTML结构格式，并用this.data中的数据填充
    this.element.innerHTML = `
      <img src="${this.data.image}" alt="${this.data.title}" class="project-img">
      <div class="project-content">
        <h3>${this.data.title}</h3>
        <p><strong>Period:</strong> ${this.data.period}</p>
        <p>${this.data.description}</p>
      </div>
    `;
    return this.element;
  }
}

// 项目列表具体内容管理器
class ProjectList {
  constructor(containerId, projectsData) {
    this.container = document.getElementById(containerId); // 获取页面中存放项目的容器元素
    this.projectsData = projectsData; // 存储所有项目的数据数组
  }

  renderAll() {
    // 遍历所有项目数据，逐个创建Project实例并应用
    this.projectsData.forEach(projectData => {
      const project = new Project(projectData);
      this.container.appendChild(project.render()); // 将项目卡片添加到容器中并且render
    });
  }
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', () => {
  // 所有项目数据
  const projectsData = [
    {
      title: "Bachelor Thesis: Digital Economy Impact on Energy Efficiency",
      period: "2021.09 - 2022.06",
      description: "Analyzed the impact of the digital economy on regional total factor energy efficiency using data from 30 Chinese provinces (2015-2019). Applied Super-Efficiency DEA-Malmquist Index, Kernel Density Estimation, and Threshold Models to explore regional differences and heterogeneity.",
      image: "img/thesis-chart.jpg"
    },
    {
      title: "Undergraduate Innovation: Rural Information Gap APP",
      period: "2019.03 - 2019.12",
      description: "Conducted pre-research for an APP to bridge rural information gaps. Responsibilities included: 1) Evaluating existing agricultural APPs; 2) Designing and distributing surveys to identify demand for agricultural information, communication, and product trading functions.",
      image: "img/app-research.jpg"
    },
    {
      title: "Graduate Research: Immune Aging Inference",
      period: "2023.10 - Present (In Progress)",
      description: "Using public single-cell RNA sequencing datasets to infer individual immune aging. Applied statistical dimensionality reduction and clustering methods to extract biological features and explore molecular/cellular changes in the aging immune system.",
      image: "img/immune-aging.png"
    },
    {
      title: "Collaborative Research: Colorectal Cancer Study",
      period: "2024.06 - Present (Unpublished)",
      description: "Investigate the potential links between environmental exposures and the early-onset of colorectal cancer. This line of research utilizes clinical data to identify novel risk factors and inform early detection strategies.",
      image: "img/blank.png"
    }
  ];

  // renderAll 项目列表
  const projectList = new ProjectList('projects-container', projectsData);
  projectList.renderAll();
});