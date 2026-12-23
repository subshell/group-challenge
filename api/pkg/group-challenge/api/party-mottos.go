package api

import (
	"group-challenge/pkg/group-challenge/models"
	"log"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/gofrs/uuid"
)

type MottoResponse struct {
	Name    string    `json:"name"`
	EndDate time.Time `json:"endDate"`
	Id      uuid.UUID `json:"partyId"`
}

func mottosHandler(c *gin.Context) {
	var err error

	parties := []*models.Party{}
	err = models.GetAllPartyMottos(&parties, con)
	if err != nil {
		log.Println("[ERROR]", err)
		c.Status(500)
		return
	}

	response := []MottoResponse{}
	for _, party := range parties {
		title := MottoResponse{}
		title.Name = party.Name
		title.EndDate = party.EndDate
		title.Id = party.ID
		response = append(response, title)
	}

	c.JSON(200, response)

}
