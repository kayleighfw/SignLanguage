using Microsoft.AspNetCore.Mvc;
using backend.admin.application;
using Microsoft.AspNetCore.Http;
using System.IO;
using System.Threading.Tasks;

namespace backend.admin.presentation
{
    [ApiController]
    [Route("api/[controller]")]
    public class VideoController : ControllerBase
    {
        private readonly VideoUploaderService _videoService;

        public VideoController(VideoUploaderService videoService)
        {
            _videoService = videoService;
        }

        [HttpPost("upload-single-video")]
        public async Task<IActionResult> UploadSingleVideo(
            [FromForm] IFormFile video,
            [FromForm] string annotator,
            [FromForm] string label)
        {
            if (video == null || video.Length == 0)
                return BadRequest("Geen video ontvangen.");

            using var ms = new MemoryStream();
            await video.CopyToAsync(ms);
            var videoBytes = ms.ToArray();

            try
            {
                var videoId = await _videoService.UploadSingleVideo(videoBytes, annotator, label);
                return Ok(new { success = true, videoId });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { success = false, message = ex.Message });
            }
        }
    }
}
