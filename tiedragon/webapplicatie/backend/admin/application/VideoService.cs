using System;
using System.Threading.Tasks;
using Google.Protobuf;
using backend.grpc;
using Grpc.Net.Client;

namespace backend.admin.application
{
        public class VideoUploaderService
    {
        private readonly VideoService.VideoServiceClient _aiClient;

        public VideoUploaderService(VideoService.VideoServiceClient aiClient)
        {
            _aiClient = aiClient;
        }

        public async Task<string> UploadSingleVideo(byte[] videoBytes, string annotator = "admin", string label = "default")
        {
            var request = new VideoRequest
            {
                Video = Google.Protobuf.ByteString.CopyFrom(videoBytes),
                Annotator = annotator,
                Label = label
            };

            var response = await _aiClient.UploadSingleVideoAsync(request);
            return response.VideoId;
        }
    }
}
