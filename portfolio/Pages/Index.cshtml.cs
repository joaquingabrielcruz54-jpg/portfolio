using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;

namespace portfolio.Pages
{
    public class IndexModel : PageModel
    {
        public string FullName => "Joaquin Gabriel P. Cruz";
        public string RoleTitle => "Junior Developer";
        public string HeroBio => "Second-year BSIT student at Cavite State University. I build functional software, desktop applications, and web interfaces using C#, Java, and modern web tech. Focused on clean code and reliable backend logic.";

        public string BackgroundEducation => "Hello! I'm a second-year Bachelor of Science in Information Technology (BSIT) student at Cavite State University Silang Campus. Passionate about software architecture and backend logic, I focus on turning complex requirements into clean, functional applications.";
        public string TechnicalFocusGoals => "My hands-on academic work centers around C#, Java, and web development using modern HTML, CSS, and JavaScript, paired with MySQL for reliable data management. Whether it's building structured desktop utilities or responsive web layouts, I enjoy solving logical problems from scratch and constantly sharpening my development workflow using Git and Visual Studio.";
        public string TechnicalStackOverview => "Proficient in C#, Java, C++, and Luau, with hands-on experience building structured desktop applications, automation utilities, and gameplay systems. Skilled in N-Tier architecture, Object-Oriented Programming (OOP), and database management using SQL Server/MySQL. Advanced competencies include runtime memory analysis, camera-relative vector math, spatial ESP mapping, and event-driven state machines.";

        public string ProjectsSubtitle => "A curated showcase of self-directed systems engineering, ranging from enterprise N-tier software architecture and relational database structures to reactive event-driven automation, spatial math, and telemetry logging.";

        public string GitHubProfileUrl => "https://github.com/joaquingabrielcruz54-jpg";

        public IReadOnlyList<FeaturedProject> FeaturedProjects { get; } =
        [
            new(
                PillTitle: "N-Tier Enterprise Financial Tracker",
                SubHeading: "N-Tier C# Financial Tracker",
                Description: "Built a structured three-tier application separating presentation, business logic, and backend data operations, integrated with MySQL and robust object-oriented patterns.",
                IconKey: "layers",
                TierBadge: "ARCHITECTURE",
                DepthTag: "sink 600m",
                RepoUrl: "https://github.com/joaquingabrielcruz54-jpg/Financial-tracker",
                RepoLabel: "Financial-tracker"
            ),
            new(
                PillTitle: "Predictive Threat Kinematics & Collision Math",
                SubHeading: "Time-to-Impact Math",
                Description: "Developed a predictive control system utilizing vector dot-products and velocity projection to dynamically calculate time-to-impact and scale burst-response windows.",
                IconKey: "compass",
                TierBadge: "VECTOR MATH",
                DepthTag: "sink 680m",
                RepoUrl: "https://github.com/joaquingabrielcruz54-jpg/Auto-block_bladeball",
                RepoLabel: "Auto-block_bladeball"
            ),
            new(
                PillTitle: "Autonomous Navigation & State Machine",
                SubHeading: "State Pathfinding",
                Description: "Designed an autonomous camera-relative movement framework featuring multi-anchor patrol loops, state hysteresis, stuck-detection recovery, and dwell timing.",
                IconKey: "route",
                TierBadge: "AUTONOMY",
                DepthTag: "sink 740m",
                RepoUrl: "https://github.com/joaquingabrielcruz54-jpg/luau-state-navigation-framework",
                RepoLabel: "luau-state-navigation-framework"
            ),
            new(
                PillTitle: "Sentinel Combat Telemetry Engine",
                SubHeading: "Event Dispatcher",
                Description: "Engineered an event-driven reactive dispatch system that hooks into active animators, maps threat rules via structured lookups, and manages strict resource lifecycles.",
                IconKey: "zap",
                TierBadge: "RARE SYSTEM",
                DepthTag: "sink 820m",
                RepoUrl: "https://github.com/joaquingabrielcruz54-jpg/luau-state-navigation-framework",
                RepoLabel: "luau-state-navigation-framework"
            ),
            new(
                PillTitle: "Hit Attribution Logger & Ring Buffer",
                SubHeading: "Telemetry & Scoring",
                Description: "Implemented a multi-stream temporal correlation engine using a ring buffer and weighted linear scoring heuristics to trace and attribute damage events.",
                IconKey: "activity",
                TierBadge: "TELEMETRY",
                DepthTag: "sink 890m",
                RepoUrl: "https://github.com/joaquingabrielcruz54-jpg/event-attribution-telemetry-logger",
                RepoLabel: "event-attribution-telemetry-logger"
            )
        ];

        public IReadOnlyList<GitHubRepoLink> GitHubRepos { get; } =
        [
            new(
                Name: "luau-state-navigation-framework",
                Description: "Lifecycle-safe Luau state & navigation engine combining camera-relative waypoint pathfinding, hysteresis locking, and table-driven event dispatch (autowalk.txt).",
                Url: "https://github.com/joaquingabrielcruz54-jpg/luau-state-navigation-framework"
            ),
            new(
                Name: "event-attribution-telemetry-logger",
                Description: "Multi-stream temporal event correlation engine using ring buffers and weighted linear scoring heuristics to attribute state changes in real time.",
                Url: "https://github.com/joaquingabrielcruz54-jpg/event-attribution-telemetry-logger"
            ),
            new(
                Name: "Auto-block_bladeball",
                Description: "Real-time trajectory prediction and adaptive burst-response engine using vector dot-products, closest-approach math, and threat-speed parameterization.",
                Url: "https://github.com/joaquingabrielcruz54-jpg/Auto-block_bladeball"
            ),
            new(
                Name: "Financial-tracker",
                Description: "Full-stack ASP.NET Core Web API & N-Tier C# financial tracker with SQL database integration, wallets, receipts, and web interface.",
                Url: "https://github.com/joaquingabrielcruz54-jpg/Financial-tracker"
            ),
            new(
                Name: "spotify-board-project",
                Description: "C# Windows media-key and motion-detector controller for playback, track skipping, and volume control.",
                Url: "https://github.com/joaquingabrielcruz54-jpg/spotify-board-project"
            )
        ];

        [BindProperty]
        public ContactInput Contact { get; set; } = new();

        [TempData]
        public string? ContactSuccessMessage { get; set; }

        public void OnGet()
        {
        }

        public IActionResult OnPost()
        {
            if (!ModelState.IsValid)
            {
                return Page();
            }

            ContactSuccessMessage = $"Signal received, {Contact.Name}. Thank you for reaching out!";
            ModelState.Clear();
            Contact = new ContactInput();
            return Redirect("/#contact");
        }
    }

    public record FeaturedProject(
        string PillTitle,
        string SubHeading,
        string Description,
        string IconKey,
        string TierBadge,
        string DepthTag,
        string? RepoUrl,
        string? RepoLabel);

    public record GitHubRepoLink(string Name, string Description, string Url);

    public class ContactInput
    {
        [Required(ErrorMessage = "Please enter your name.")]
        [StringLength(80)]
        public string Name { get; set; } = string.Empty;

        [Required(ErrorMessage = "Please enter your email.")]
        [EmailAddress(ErrorMessage = "Please enter a valid email address.")]
        public string Email { get; set; } = string.Empty;

        [Required(ErrorMessage = "Please enter a message.")]
        [StringLength(1000)]
        public string Message { get; set; } = string.Empty;
    }
}
