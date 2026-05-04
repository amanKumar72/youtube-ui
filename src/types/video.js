export class VideoTypes {
  static get Thumbnail() {
    return {
      url: '',
      width: 0,
      height: 0,
    };
  }

  static get Thumbnails() {
    return {
      default: this.Thumbnail,
      medium: this.Thumbnail,
      high: this.Thumbnail,
      standard: this.Thumbnail,
      maxres: this.Thumbnail,
    };
  }

  static get Snippet() {
    return {
      publishedAt: '',
      channelId: '',
      title: '',
      description: '',
      thumbnails: this.Thumbnails,
      channelTitle: '',
      tags: [],
      categoryId: '',
      liveBroadcastContent: '',
      localized: {
        title: '',
        description: '',
      },
      defaultAudioLanguage: '',
    };
  }

  static get ContentDetails() {
    return {
      duration: '',
      dimension: '',
      definition: '',
      caption: '',
      licensedContent: false,
      contentRating: {},
      projection: '',
    };
  }

  static get Statistics() {
    return {
      viewCount: '',
      likeCount: '',
      favoriteCount: '',
      commentCount: '',
    };
  }

  static get VideoItem() {
    return {
      kind: '',
      id: '',
      snippet: this.Snippet,
      contentDetails: this.ContentDetails,
      statistics: this.Statistics,
    };
  }

  static get VideoResponse() {
    return {
      kind: '',
      items: this.VideoItem,
    };
  }

  static get VideosApiResponse() {
    return {
      statusCode: 200,
      data: {
        page: 1,
        limit: 10,
        totalPages: 1,
        previousPage: false,
        nextPage: false,
        totalItems: 0,
        currentPageItems: 0,
        data: [this.VideoResponse],
      },
      message: '',
      success: true,
    };
  }
}
