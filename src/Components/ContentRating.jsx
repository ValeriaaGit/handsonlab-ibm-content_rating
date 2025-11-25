
import React, { Component } from 'react';
import './ContentRating.css';

class ContentRating extends Component {
  constructor() {
    super();
    // initialize states for likes and dislikes
    this.state = {
      likes: 0,
      dislikes: 0,
      // --- Event Handlers ---
      handleLike: () => { // when user clicks 'like'
        this.setState((prevState) => ({
          likes: prevState.likes + 1,
          totalRatings: prevState.totalRatings + 1
        }));
      },
      handleDislike: () => { // when user clicks 'dislike'
        this.setState((prevState) => ({
          dislikes: prevState.dislikes + 1,
          totalRatings: prevState.totalRatings + 1
        }));
      },
      totalRatings: 0,
      handleRatings: () => {
        this.setState((prevState) => ({
          totalRatings: prevState.likes + prevState.dislikes
        }));
      }
    }
  }

  render() {
    return (
     <>
      <div className='content-rating'>
        <p>
          Dogs are better than cats.
        </p>

        <div className='rating-buttons'>
          <button className='like-button' onClick={this.state.handleLike}>
            Like ({this.state.likes})
          </button>

          <button className='dislike-button' onClick={this.state.handleDislike}>
            Dislike ({this.state.dislikes})
          </button>

          <p>
            ---------- Total Ratings ----------
            <br></br>
            ({this.state.totalRatings})
          </p>
        </div>
      </div>
     </>
    );
  }
}

export default ContentRating;
