using System.Diagnostics;
using Microsoft.AspNetCore.Mvc;
using NewMission5.Models;

namespace NewMission5.Controllers;
// Comment
public class HomeController : Controller
{
    public IActionResult Index()
    {
        return View();
    }

    public IActionResult TutorCalculator()
    {
        return View();
    }

    [ResponseCache(Duration = 0, Location = ResponseCacheLocation.None, NoStore = true)]
    public IActionResult Error()
    {
        return View(new ErrorViewModel { RequestId = Activity.Current?.Id ?? HttpContext.TraceIdentifier });
    }
}