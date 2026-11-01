package devPilot.backend.services.ai;

import java.util.*;
import devPilot.backend.dto.CitationDto;

public record RetrievedContext (
    List<CitationDto> citations,
    String contextText){
}